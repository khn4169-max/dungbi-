import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  ThumbsUp,
  Trash2,
  Sparkles,
  Heart,
  Smile,
  CheckCircle,
  Filter,
  User,
  ShieldAlert,
} from 'lucide-react';

export interface CommentItem {
  id: string;
  author: string;
  badge: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
  password?: string;
}

const WISH_BADGES = [
  '🍀 1등 예감',
  '🙏 당첨 기원',
  '🎉 대박 예감',
  '🔥 이번주 내꺼',
  '💎 대박 기운',
  '⭐ 행운 가득',
];

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-1',
    author: '1등예감맨',
    badge: '🍀 1등 예감',
    content: '추천받은 5세트로 이번주 로또 구매 완료했습니다! 1등 되면 모두에게 행운을 나눌게요 🍀',
    createdAt: '2026. 08. 08. 14:20',
    likes: 12,
  },
  {
    id: 'cmt-2',
    author: '로또매니아',
    badge: '🎉 대박 예감',
    content: '고정수 조건 설정 기능이 진짜 유용하네요! 수동 조합 번호 추출이 너무 편리합니다.',
    createdAt: '2026. 08. 08. 11:05',
    likes: 8,
  },
  {
    id: 'cmt-3',
    author: '행운의신',
    badge: '🙏 당첨 기원',
    content: '다들 이번 주 상쾌한 기운으로 좋은 결과 얻으시길 바랍니다! 1등 가자!!',
    createdAt: '2026. 08. 07. 19:45',
    likes: 15,
  },
  {
    id: 'cmt-4',
    author: '대박꿈',
    badge: '🔥 이번주 내꺼',
    content: '꿈에 나온 조상님 숫자랑 꿈해몽 키워드 조합으로 뽑아봤어요. 대박 예감!',
    createdAt: '2026. 08. 07. 10:12',
    likes: 6,
  },
];

export const CommentSection: React.FC = () => {
  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = localStorage.getItem('lotto_community_comments');
      return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
    } catch {
      return INITIAL_COMMENTS;
    }
  });

  // Form input states
  const [author, setAuthor] = useState<string>('');
  const [badge, setBadge] = useState<string>(WISH_BADGES[0]);
  const [content, setContent] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  // Delete modal state
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteInputPwd, setDeleteInputPwd] = useState<string>('');
  const [deleteError, setDeleteError] = useState<string>('');

  // Persist comments to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lotto_community_comments', JSON.stringify(comments));
    } catch (e) {
      console.error('Failed to save comments', e);
    }
  }, [comments]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}. ${(now.getMonth() + 1)
      .toString()
      .padStart(2, '0')}. ${now.getDate().toString().padStart(2, '0')}. ${now
      .getHours()
      .toString()
      .padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newComment: CommentItem = {
      id: `cmt-${Date.now()}`,
      author: author.trim(),
      badge,
      content: content.trim(),
      createdAt: formattedDate,
      likes: 0,
      password: password.trim() || undefined,
    };

    setComments((prev) => [newComment, ...prev]);
    setContent('');
    setPassword('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 2500);
  };

  const handleToggleLike = (id: string) => {
    setComments((prev) =>
      prev.map((cmt) => {
        if (cmt.id === id) {
          const isLiked = !cmt.isLiked;
          return {
            ...cmt,
            isLiked,
            likes: isLiked ? cmt.likes + 1 : cmt.likes - 1,
          };
        }
        return cmt;
      })
    );
  };

  const handleDeleteRequest = (id: string) => {
    const target = comments.find((c) => c.id === id);
    if (!target) return;

    // If no password set on initial sample comment, confirm simple deletion
    if (!target.password) {
      if (window.confirm('이 댓글을 삭제하시겠습니까?')) {
        setComments((prev) => prev.filter((c) => c.id !== id));
      }
      return;
    }

    setDeletingId(id);
    setDeleteInputPwd('');
    setDeleteError('');
  };

  const confirmDeleteWithPassword = () => {
    if (!deletingId) return;
    const target = comments.find((c) => c.id === deletingId);
    if (!target) return;

    if (target.password && target.password !== deleteInputPwd.trim()) {
      setDeleteError('비밀번호가 일치하지 않습니다.');
      return;
    }

    setComments((prev) => prev.filter((c) => c.id !== deletingId));
    setDeletingId(null);
    setDeleteInputPwd('');
    setDeleteError('');
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === 'popular') {
      return b.likes - a.likes;
    }
    return b.id.localeCompare(a.id);
  });

  return (
    <div id="comments-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 md:p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
              실시간 커뮤니티 응원 댓글
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold">
                {comments.length}개
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              서로의 1등 당첨을 응원하고 행운의 기운을 나누어보세요!
            </p>
          </div>
        </div>

        {/* Sort Filter Toggle */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl text-xs font-semibold">
          <button
            type="button"
            onClick={() => setSortBy('latest')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              sortBy === 'latest'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-bold shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            최신순
          </button>
          <button
            type="button"
            onClick={() => setSortBy('popular')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              sortBy === 'popular'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-bold shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            좋아요순
          </button>
        </div>
      </div>

      {/* Write Comment Form */}
      <form onSubmit={handleSubmit} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 rounded-2xl p-4 md:p-5 space-y-3">
        {submitSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>응원 댓글이 등록되었습니다! 행운이 가득하시길 바랍니다 🍀</span>
          </div>
        )}

        {/* Name, Badge, Password Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              닉네임 *
            </label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                maxLength={12}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="예: 1등당첨자"
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              행운 태그
            </label>
            <select
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {WISH_BADGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              삭제 비밀번호 (선택)
            </label>
            <input
              type="password"
              maxLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="4자리 숫자/문자"
              className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Comment Content Area */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            댓글 내용 *
          </label>
          <textarea
            required
            rows={2}
            maxLength={200}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="이번 주 로또 당첨 기원 메시지나 소감을 자유롭게 입력하세요."
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] text-slate-400">
            {content.length}/200자
          </span>
          <button
            type="submit"
            disabled={!author.trim() || !content.trim()}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>댓글 등록하기</span>
          </button>
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-3">
        {sortedComments.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">
            아직 작성된 댓글이 없습니다. 첫 번째 응원 댓글을 남겨보세요!
          </div>
        ) : (
          sortedComments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              {/* Comment Header */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {comment.author}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-[10px] font-semibold border border-amber-200 dark:border-amber-800">
                    {comment.badge}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {comment.createdAt}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Like Button */}
                  <button
                    onClick={() => handleToggleLike(comment.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 ${
                      comment.isLiked
                        ? 'bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <ThumbsUp className={`w-3 h-3 ${comment.isLiked ? 'fill-rose-500' : ''}`} />
                    <span>{comment.likes}</span>
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteRequest(comment.id)}
                    className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                    title="댓글 삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Comment Body */}
              <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {comment.content}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Password Delete Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
              <ShieldAlert className="w-5 h-5" />
              <span>댓글 삭제 비밀번호 확인</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              댓글 등록 시 입력했던 비밀번호를 입력해주세요.
            </p>
            {deleteError && (
              <div className="text-xs text-rose-600 dark:text-rose-400 font-semibold bg-rose-50 dark:bg-rose-950/60 p-2 rounded-xl">
                {deleteError}
              </div>
            )}
            <input
              type="password"
              value={deleteInputPwd}
              onChange={(e) => setDeleteInputPwd(e.target.value)}
              placeholder="비밀번호 입력"
              className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                취소
              </button>
              <button
                type="button"
                onClick={confirmDeleteWithPassword}
                className="px-4 py-2 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow"
              >
                삭제하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
