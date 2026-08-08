import { TemplateConfig } from '../types';

export function generateHtmlTemplate(config: TemplateConfig): string {
  const isDark = config.theme === 'dark';
  const bgClass = isDark ? '#0f172a' : '#f8fafc';
  const textClass = isDark ? '#f8fafc' : '#0f172a';
  const cardBg = isDark ? '#1e293b' : '#ffffff';
  const mutedText = isDark ? '#94a3b8' : '#64748b';
  const borderColor = isDark ? '#334155' : '#e2e8f0';

  if (config.preset === 'portfolio') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: ${bgClass};
      color: ${textClass};
      line-height: 1.6;
      padding: 0;
    }
    .container { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem; }
    header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 2rem; border-bottom: 1px solid ${borderColor}; }
    .logo { font-size: 1.25rem; font-weight: 700; color: ${config.primaryColor}; text-decoration: none; }
    nav a { margin-left: 1.5rem; color: ${textClass}; text-decoration: none; font-size: 0.95rem; font-weight: 500; }
    nav a:hover { color: ${config.primaryColor}; }
    .hero { margin: 4rem 0 3rem 0; text-align: left; }
    .hero h1 { font-size: 2.75rem; font-weight: 800; line-height: 1.2; margin-bottom: 1rem; letter-spacing: -0.02em; }
    .hero p { font-size: 1.25rem; color: ${mutedText}; max-width: 650px; margin-bottom: 2rem; }
    .btn { display: inline-block; background-color: ${config.primaryColor}; color: #ffffff; padding: 0.75rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 600; border: none; cursor: pointer; transition: opacity 0.2s; }
    .btn:hover { opacity: 0.9; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-top: 3rem; }
    .card { background-color: ${cardBg}; border: 1px solid ${borderColor}; border-radius: 12px; padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s; }
    .card:hover { transform: translateY(-2px); }
    .card h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
    .card p { color: ${mutedText}; font-size: 0.95rem; }
    footer { margin-top: 5rem; padding-top: 2rem; border-top: 1px solid ${borderColor}; text-align: center; color: ${mutedText}; font-size: 0.875rem; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <a href="#" class="logo">${config.title}</a>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    ${config.showHero ? `
    <section class="hero">
      <h1>Hello, I'm a Creator & Developer 👋</h1>
      <p>${config.subtitle}</p>
      <a href="#contact" class="btn">${config.ctaText}</a>
    </section>
    ` : ''}

    ${config.showFeatures ? `
    <section id="projects">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">Featured Work</h2>
      <div class="grid">
        <div class="card">
          <h3>🚀 Web Application</h3>
          <p>A performant full-stack dashboard designed with ultra-clean UX and speed.</p>
        </div>
        <div class="card">
          <h3>🎨 Design System</h3>
          <p>A accessible component library crafted for scale and dark mode support.</p>
        </div>
        <div class="card">
          <h3>⚡ API Integration</h3>
          <p>Real-time microservice layer optimized for resilience and minimal latency.</p>
        </div>
      </div>
    </section>
    ` : ''}

    ${config.showFooter ? `
    <footer>
      <p>&copy; ${new Date().getFullYear()} ${config.title}. Built with simple HTML & CSS template.</p>
    </footer>
    ` : ''}
  </div>
</body>
</html>`;
  }

  if (config.preset === 'blog') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Georgia, Cambria, "Times New Roman", Times, serif;
      background-color: ${bgClass};
      color: ${textClass};
      line-height: 1.8;
      padding: 0;
    }
    .container { max-width: 760px; margin: 0 auto; padding: 2.5rem 1.25rem; }
    header { text-align: center; margin-bottom: 3rem; padding-bottom: 2rem; border-bottom: 2px solid ${borderColor}; }
    .site-title { font-size: 2.5rem; font-weight: bold; color: ${textClass}; text-decoration: none; }
    .tagline { color: ${mutedText}; font-size: 1.1rem; margin-top: 0.5rem; font-style: italic; }
    .post { margin-bottom: 3.5rem; }
    .post-meta { font-size: 0.875rem; color: ${config.primaryColor}; text-transform: uppercase; letter-spacing: 0.05em; font-family: sans-serif; font-weight: 600; margin-bottom: 0.5rem; }
    .post-title { font-size: 1.85rem; font-weight: 700; line-height: 1.3; margin-bottom: 0.75rem; }
    .post-title a { color: ${textClass}; text-decoration: none; }
    .post-title a:hover { color: ${config.primaryColor}; }
    .post-excerpt { font-size: 1.1rem; color: ${mutedText}; margin-bottom: 1rem; }
    .read-more { font-family: sans-serif; font-size: 0.9rem; font-weight: 600; color: ${config.primaryColor}; text-decoration: none; }
    footer { border-top: 1px solid ${borderColor}; padding-top: 2rem; text-align: center; color: ${mutedText}; font-family: sans-serif; font-size: 0.875rem; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <a href="#" class="site-title">${config.title}</a>
      <p class="tagline">${config.subtitle}</p>
    </header>

    ${config.showHero ? `
    <main>
      <article class="post">
        <div class="post-meta">August 8, 2026 • 5 min read</div>
        <h2 class="post-title"><a href="#">Building Clean & Maintainable Web Interfaces</a></h2>
        <p class="post-excerpt">Simplicity is the ultimate sophistication. When crafting web templates, sticking to semantic HTML and essential styling yields unbeatable performance and accessibility.</p>
        <a href="#" class="read-more">Read Full Article &rarr;</a>
      </article>

      <article class="post">
        <div class="post-meta">August 1, 2026 • 3 min read</div>
        <h2 class="post-title"><a href="#">Why Lightweight Boilerplates Matter</a></h2>
        <p class="post-excerpt">Avoid unnecessary bundle overhead for straightforward projects. Clean HTML starter blocks allow rapid prototyping without complex build configuration.</p>
        <a href="#" class="read-more">Read Full Article &rarr;</a>
      </article>
    </main>
    ` : ''}

    ${config.showFooter ? `
    <footer>
      <p>&copy; ${new Date().getFullYear()} ${config.title}. All rights reserved.</p>
    </footer>
    ` : ''}
  </div>
</body>
</html>`;
  }

  if (config.preset === 'starter') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: ${bgClass};
      color: ${textClass};
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 2rem;
    }
    .card {
      background: ${cardBg};
      border: 1px solid ${borderColor};
      padding: 3rem 2.5rem;
      border-radius: 16px;
      max-width: 520px;
      width: 100%;
      text-align: center;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
    }
    .badge {
      display: inline-block;
      background-color: ${config.primaryColor}15;
      color: ${config.primaryColor};
      padding: 0.35rem 0.85rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 1.25rem;
    }
    h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.75rem; letter-spacing: -0.01em; }
    p { color: ${mutedText}; font-size: 1.05rem; margin-bottom: 2rem; line-height: 1.5; }
    .btn {
      display: inline-block;
      width: 100%;
      background-color: ${config.primaryColor};
      color: #ffffff;
      padding: 0.85rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: opacity 0.2s;
    }
    .btn:hover { opacity: 0.9; }
    footer { margin-top: 2rem; font-size: 0.85rem; color: ${mutedText}; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">Simple HTML Starter</div>
    <h1>${config.title}</h1>
    <p>${config.subtitle}</p>
    <a href="#" class="btn">${config.ctaText}</a>
  </div>
  ${config.showFooter ? `<footer>&copy; ${new Date().getFullYear()} ${config.title}</footer>` : ''}
</body>
</html>`;
  }

  // Default: Landing Page
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.title}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background-color: ${bgClass};
      color: ${textClass};
      line-height: 1.6;
    }
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 2rem;
      max-width: 1100px;
      margin: 0 auto;
    }
    .brand { font-size: 1.3rem; font-weight: 800; color: ${config.primaryColor}; text-decoration: none; }
    .nav-links a { margin-left: 1.5rem; color: ${textClass}; text-decoration: none; font-size: 0.95rem; }
    .hero {
      text-align: center;
      padding: 5rem 1.5rem 4rem 1.5rem;
      max-width: 800px;
      margin: 0 auto;
    }
    .hero h1 { font-size: 3rem; font-weight: 800; line-height: 1.15; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
    .hero p { font-size: 1.25rem; color: ${mutedText}; margin-bottom: 2.25rem; }
    .cta-btn {
      display: inline-block;
      background-color: ${config.primaryColor};
      color: #ffffff;
      padding: 0.875rem 2rem;
      border-radius: 8px;
      text-decoration: none;
      font-size: 1.05rem;
      font-weight: 600;
      box-shadow: 0 4px 14px 0 ${config.primaryColor}40;
    }
    .features {
      max-width: 1000px;
      margin: 3rem auto;
      padding: 0 1.5rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.75rem;
    }
    .feature-card {
      background-color: ${cardBg};
      border: 1px solid ${borderColor};
      padding: 2rem;
      border-radius: 12px;
    }
    .feature-icon {
      font-size: 1.75rem;
      margin-bottom: 1rem;
    }
    .feature-card h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; }
    .feature-card p { color: ${mutedText}; font-size: 0.95rem; }
    footer {
      border-top: 1px solid ${borderColor};
      padding: 2.5rem 1.5rem;
      text-align: center;
      color: ${mutedText};
      font-size: 0.9rem;
      margin-top: 4rem;
    }
  </style>
</head>
<body>
  <nav class="navbar">
    <a href="#" class="brand">${config.title}</a>
    <div class="nav-links">
      <a href="#features">Features</a>
      <a href="#about">About</a>
      <a href="#" class="cta-btn" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Get Started</a>
    </div>
  </nav>

  ${config.showHero ? `
  <section class="hero">
    <h1>${config.title}</h1>
    <p>${config.subtitle}</p>
    <a href="#" class="cta-btn">${config.ctaText}</a>
  </section>
  ` : ''}

  ${config.showFeatures ? `
  <section class="features" id="features">
    <div class="feature-card">
      <div class="feature-icon">⚡</div>
      <h3>Fast & Lightweight</h3>
      <p>Zero dependencies or complex setups. Clean, valid W3C standard HTML structure.</p>
    </div>
    <div class="feature-card">
      <div class="feature-icon">📱</div>
      <h3>Fully Responsive</h3>
      <p>Looks crisp and modern across desktop monitors, tablets, and mobile screens.</p>
    </div>
    <div class="feature-card">
      <div class="feature-icon">🎨</div>
      <h3>Easy to Customize</h3>
      <p>Sensible inline CSS structure designed for instant modification and deployment.</p>
    </div>
  </section>
  ` : ''}

  ${config.showFooter ? `
  <footer>
    <p>&copy; ${new Date().getFullYear()} ${config.title}. Created with Simple HTML Template.</p>
  </footer>
  ` : ''}
</body>
</html>`;
}
