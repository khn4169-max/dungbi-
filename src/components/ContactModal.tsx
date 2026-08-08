import React, { useState } from 'react';
import { Mail, Building, User, Phone, Send, CheckCircle2, AlertCircle, X, HelpCircle, ShieldCheck, Sparkles, Settings } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  // Formspree Form ID (기본값 또는 사용자 설정값)
  const [formspreeId, setFormspreeId] = useState<string>(() => {
    return localStorage.getItem('formspree_form_id') || 'mbjnanor';
  });
  const [showEndpointSettings, setShowEndpointSettings] = useState<boolean>(false);

  // Form inputs
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('사업 제휴');
  const [message, setMessage] = useState('');
  const [agreePrivacy, setAgreePrivacy] = useState(false);

  // Submit states
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSaveFormspreeId = (newId: string) => {
    const cleanId = newId.trim().replace(/^https?:\/\/formspree\.io\/f\//, '');
    setFormspreeId(cleanId);
    localStorage.setItem('formspree_form_id', cleanId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreePrivacy) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }

    if (!formspreeId.trim()) {
      alert('Formspree Form ID를 입력해주세요.');
      setShowEndpointSettings(true);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const endpoint = `https://formspree.io/f/${formspreeId.trim()}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          category,
          message,
          _subject: `[제휴문의] ${companyName || contactName} - ${category}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        // Reset form inputs
        setCompanyName('');
        setContactName('');
        setEmail('');
        setPhone('');
        setMessage('');
        setAgreePrivacy(false);
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus('error');
        setErrorMessage(
          data?.errors?.[0]?.message || '전송 중 오류가 발생했습니다. Formspree Form ID를 확인해주세요.'
        );
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 transition-all">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">제휴 & 비즈니스 문의</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Formspree를 통해 빠른 제휴 문의를 보내실 수 있습니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formspree Endpoint Settings Toggle */}
        <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <Settings className="w-3.5 h-3.5 text-indigo-500" />
              <span>Formspree 연결 ID: <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-mono text-[11px]">{formspreeId}</code></span>
            </div>
            <button
              type="button"
              onClick={() => setShowEndpointSettings(!showEndpointSettings)}
              className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold text-[11px]"
            >
              {showEndpointSettings ? '접기' : 'ID 변경'}
            </button>
          </div>

          {showEndpointSettings && (
            <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                Formspree Form ID 또는 URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formspreeId}
                  onChange={(e) => handleSaveFormspreeId(e.target.value)}
                  placeholder="예: xknpqrst 또는 https://formspree.io/f/xknpqrst"
                  className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                💡 <a href="https://formspree.io" target="_blank" rel="noreferrer" className="text-indigo-500 underline">Formspree.io</a> 가입 후 생성된 폼의 Unique ID (예: <code>xzboqkpj</code>)를 입력하시면 본인 이메일로 전달됩니다.
              </p>
            </div>
          )}
        </div>

        {/* Success View */}
        {status === 'success' ? (
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                제휴 문의가 성공적으로 전달되었습니다!
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                작성해주신 내용을 확인 후 담당자가 신속하게 이메일로 답변드리겠습니다. 감사합니다.
              </p>
            </div>
            <button
              onClick={() => {
                setStatus('idle');
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              확인 및 닫기
            </button>
          </div>
        ) : (
          /* Form Input View */
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {status === 'error' && (
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Company Name */}
              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  회사/단체명 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="예: (주)행운컴퍼니"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Contact Name */}
              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  담당자 성함 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="예: 홍길동 팀장"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email */}
              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  이메일 주소 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@company.com"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  연락처
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                문의 유형
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              >
                <option value="사업 제휴">사업 제휴</option>
                <option value="광고 및 마케팅">광고 및 마케팅</option>
                <option value="콘텐츠 및 데이터 제휴">콘텐츠 및 데이터 제휴</option>
                <option value="기타 문의">기타 문의</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                제휴 내용 및 상세 제안 <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="제휴 제안 내용, 목적, 상호 협력 방안 등을 자유롭게 입력해주세요."
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all resize-none"
              />
            </div>

            {/* Privacy Agreement */}
            <div className="flex items-start space-x-2 pt-1">
              <input
                type="checkbox"
                id="agreePrivacy"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="agreePrivacy" className="text-[11px] text-slate-600 dark:text-slate-400 cursor-pointer select-none leading-tight">
                [필수] 제휴 문의 처리를 위한 개인정보(회사명, 담당자명, 이메일, 연락처) 수집 및 이용에 동의합니다.
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>전송 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Formspree로 제휴 문의 보내기</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
