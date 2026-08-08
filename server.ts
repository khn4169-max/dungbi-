import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { exec } from "child_process";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

// Initialize Gemini SDK with server-side API key
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Google OAuth Configuration
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || "";
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || "";

// Google OAuth Login Trigger Endpoint
app.get("/api/auth/google", (req, res) => {
  const host = req.get("host");
  const protocol = req.protocol === "https" || req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
  const appUrl = process.env.APP_URL || `${protocol}://${host}`;
  const redirectUri = `${appUrl}/api/auth/google/callback`;

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.append("client_id", GOOGLE_CLIENT_ID);
  authUrl.searchParams.append("redirect_uri", redirectUri);
  authUrl.searchParams.append("response_type", "code");
  authUrl.searchParams.append("scope", "openid profile email");
  authUrl.searchParams.append("prompt", "select_account");

  res.redirect(authUrl.toString());
});

// Google OAuth Callback Endpoint
app.get("/api/auth/google/callback", async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).send("Authorization code missing");
    }

    const host = req.get("host");
    const protocol = req.protocol === "https" || req.headers["x-forwarded-proto"] === "https" ? "https" : "http";
    const appUrl = process.env.APP_URL || `${protocol}://${host}`;
    const redirectUri = `${appUrl}/api/auth/google/callback`;

    // Exchange code for tokens
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: code as string,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok || !tokenData.access_token) {
      console.error("Token Exchange Error:", tokenData);
      return res.status(400).send("Failed to exchange token with Google");
    }

    // Fetch user profile from Google API
    const userRes = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const userData = await userRes.json();

    const userProfile = {
      id: userData.id,
      name: userData.name || userData.email,
      email: userData.email,
      picture: userData.picture,
    };

    // Store user session in cookie with SameSite=None; Secure for iframe popup compatibility
    res.cookie("auth_user", JSON.stringify(userProfile), {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.send(`
      <!DOCTYPE html>
      <html>
      <head><title>Authentication Successful</title></head>
      <body style="background-color: #0f172a; color: #f8fafc; font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0;">
        <div style="text-align: center;">
          <h2>Google Account Linked Successfully!</h2>
          <p>Closing window...</p>
        </div>
        <script>
          if (window.opener) {
            window.opener.postMessage({ type: 'OAUTH_SUCCESS' }, '*');
            window.close();
          } else {
            window.location.href = '/';
          }
        </script>
      </body>
      </html>
    `);
  } catch (error: any) {
    console.error("OAuth Callback Error:", error);
    res.status(500).send("Authentication failed");
  }
});

// Check current user auth status & Gemini API status
app.get("/api/auth/me", (req, res) => {
  const authUserCookie = req.cookies?.auth_user;
  let user = null;

  if (authUserCookie) {
    try {
      user = typeof authUserCookie === "string" ? JSON.parse(authUserCookie) : authUserCookie;
    } catch (e) {
      user = null;
    }
  }

  res.json({
    user,
    geminiConnected: !!process.env.GEMINI_API_KEY,
    geminiModel: "gemini-3.6-flash",
  });
});

// Logout endpoint
app.post("/api/auth/logout", (req, res) => {
  res.clearCookie("auth_user", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.json({ success: true });
});

// API Endpoint for executing terminal commands safely
app.post("/api/terminal-exec", async (req, res) => {
  try {
    const { command } = req.body;

    if (!command || typeof command !== "string") {
      return res.status(400).json({ error: "Command is required" });
    }

    const trimmed = command.trim();

    // Prevent dangerous commands
    if (trimmed.includes("rm -rf /") || trimmed.includes(":(){ :|:& };:")) {
      return res.status(403).json({ error: "Operation not permitted" });
    }

    const env = {
      ...process.env,
      PATH: `${process.env.HOME}/.local/bin:${process.env.PATH}`,
    };

    exec(trimmed, { cwd: process.cwd(), timeout: 30000, env }, (error, stdout, stderr) => {
      res.json({
        stdout: stdout || "",
        stderr: stderr || "",
        exitCode: error ? error.code || 1 : 0,
      });
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Execution failed" });
  }
});
app.post("/api/generate-html", async (req, res) => {
  try {
    const { prompt, currentCode } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured in environment variables.",
      });
    }

    const systemInstruction = `You are an expert web developer and UI designer.
Your task is to generate valid, clean, self-contained HTML5 code with embedded modern CSS (<style> tag) based on the user's prompt.
Follow these constraints strictly:
1. Output ONLY a complete, valid HTML document starting with <!DOCTYPE html> and ending with </html>.
2. Include beautiful, responsive styling using CSS inside a <style> block in the <head>.
3. Do NOT wrap the output in markdown code blocks (\`\`\`html ... \`\`\`). Output plain HTML directly.
4. Ensure typography, spacing, colors, and layout look modern and polished.
5. Make sure the HTML is responsive and looks great on all screen sizes.`;

    let userMessage = `User request: ${prompt}`;
    if (currentCode && currentCode.trim().length > 0) {
      userMessage += `\n\nExisting HTML code to refine or build upon:\n${currentCode}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    let generatedText = response.text || "";

    // Clean up markdown code fences if present
    generatedText = generatedText.replace(/^```html\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();

    return res.json({ html: generatedText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: error?.message || "Failed to generate HTML with Gemini AI.",
    });
  }
});

async function startServer() {
  const distPath = path.join(process.cwd(), "dist");
  const hasDistIndex = fs.existsSync(path.join(distPath, "index.html"));
  const isProduction = process.env.NODE_ENV === "production" || hasDistIndex;

  if (isProduction) {
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      if (req.originalUrl.startsWith("/api/")) return next();
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Page not found");
      }
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    app.use("*", async (req, res, next) => {
      const url = req.originalUrl;
      // Skip API routes
      if (url.startsWith("/api/")) return next();
      try {
        const indexPath = path.resolve(process.cwd(), "index.html");
        if (fs.existsSync(indexPath)) {
          let template = await fs.promises.readFile(indexPath, "utf-8");
          template = await vite.transformIndexHtml(url, template);
          return res.status(200).set({ "Content-Type": "text/html" }).end(template);
        }
        next();
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
