import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { sanitizeRichText } from './sanitizeHtml.js'
import { QUIZ_QUESTIONS, TOTAL, TOTAL_A, TOTAL_B, PASS_A, PASS_B, PASS_THRESHOLD } from './learnData.js'

const SHARE_TEXT = 'Volg de gratis CLVM Academie — professionele online training voor Contract & Leveranciersmanagement. Modules, kennistoets en 2 bewijzen van deelname. 🎓'

function ShareBar() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const enc = encodeURIComponent
  const links = [
    {
      label: 'LinkedIn',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      ),
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      color: 'hover:bg-[#0077b5]/10 hover:text-[#0077b5] hover:border-[#0077b5]/30',
    },
    {
      label: 'WhatsApp',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      ),
      href: `https://wa.me/?text=${enc(SHARE_TEXT + ' ' + url)}`,
      color: 'hover:bg-[#25d366]/10 hover:text-[#25d366] hover:border-[#25d366]/30',
    },
    {
      label: 'X',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
      ),
      href: `https://twitter.com/intent/tweet?text=${enc(SHARE_TEXT)}&url=${enc(url)}`,
      color: 'hover:bg-gray-100 hover:text-gray-900 hover:border-gray-300',
    },
  ]
  function copyLink() {
    navigator.clipboard.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) })
  }
  return (
    <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
      <span className="text-xs text-gray-400 font-medium mr-1">{t('learnPage.shareLabel')}</span>
      {links.map(l => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 text-xs font-semibold transition-all ${l.color}`}>
          {l.icon}{l.label}
        </a>
      ))}
      <button onClick={copyLink}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${copied ? 'border-green-300 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50 hover:border-gray-300'}`}>
        {copied ? t('learnPage.copied') : (
          <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>{t('learnPage.copyLink')}</>
        )}
      </button>
    </div>
  )
}

const STORAGE_KEY = 'learn_progress_v1'

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') } catch { return null }
}
function persist(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch {}
}

function isCertDataComplete(certData) {
  return !!(
    certData?.firstName?.trim() &&
    certData?.lastName?.trim() &&
    certData?.birthDate?.trim() &&
    certData?.email?.trim().includes('@') &&
    certData?.privacyAccepted
  )
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function printCertificate({ name, jobTitle, birthDate, certTitle, certSub, certText, certScore, certTotal, date }) {
  const pct = certTotal > 0 ? Math.round((certScore / certTotal) * 100) : 0
  const birthdateStr = birthDate
    ? new Date(birthDate).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })
    : ''
  const safeCertTitle = escapeHtml(certTitle)
  const safeName = escapeHtml(name)
  const safeJobTitle = escapeHtml(jobTitle)
  const safeCertSub = escapeHtml(certSub)
  const safeCertText = escapeHtml(certText)
  const safeDate = escapeHtml(date)
  const win = window.open('', '_blank')
  win.document.write(`<!DOCTYPE html><html lang="nl"><head>
    <meta charset="UTF-8"><title>Bewijs van Deelname</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: Georgia, 'Times New Roman', serif;
        background: #f5f0eb;
        display: flex; justify-content: center; align-items: center;
        min-height: 100vh; padding: 40px 20px;
        -webkit-print-color-adjust: exact; print-color-adjust: exact;
      }
      .cert {
        background: #ffffff;
        width: 720px; max-width: 100%;
        border: 2.5px solid #8b5e3c;
        border-radius: 16px;
        padding: 56px 72px;
        text-align: center;
        position: relative;
        box-shadow: 0 4px 32px rgba(139,94,60,0.12);
      }
      .cert-inner-border {
        position: absolute; inset: 10px;
        border: 1px solid #c9a97d;
        border-radius: 10px;
        opacity: 0.5;
        pointer-events: none;
      }
      .cert-logo {
        font-size: 11px; letter-spacing: 3px; text-transform: uppercase;
        color: #8b5e3c; margin-bottom: 28px; font-weight: bold;
      }
      .cert-title {
        font-size: 32px; font-weight: bold; color: #1a1a1a;
        margin-bottom: 6px; line-height: 1.2;
      }
      .cert-sub {
        font-size: 13px; color: #888; margin-bottom: 32px;
      }
      .cert-issued {
        font-size: 13px; color: #666; margin-bottom: 8px;
      }
      .cert-name {
        font-size: 38px; color: #8b5e3c; font-style: italic;
        display: inline-block;
        border-bottom: 1.5px solid #c9a97d;
        padding-bottom: 6px; margin-bottom: 8px;
        line-height: 1.2;
      }
      .cert-jobtitle {
        font-size: 14px; color: #888; margin-bottom: 4px;
      }
      .cert-birthdate {
        font-size: 13px; color: #888; margin-bottom: 28px; margin-top: 4px;
      }
      .cert-body {
        font-size: 14px; color: #444; line-height: 1.75;
        max-width: 480px; margin: 0 auto 28px;
      }
      .cert-score {
        display: inline-block;
        border: 1.5px solid #8b5e3c;
        border-radius: 6px;
        padding: 6px 24px;
        font-size: 14px; color: #8b5e3c;
        font-weight: 600;
        margin-bottom: 28px;
      }
      .cert-date {
        font-size: 12px; color: #aaa;
      }
      @media print {
        body { background: white; padding: 0; }
        .cert { box-shadow: none; border-radius: 0; border: 2px solid #8b5e3c; width: 100%; padding: 40px 56px; }
        .cert-inner-border { border-radius: 0; }
      }
    </style>
  </head><body>
    <div class="cert">
      <div class="cert-inner-border"></div>
      <div class="cert-logo">CLVM Academie</div>
      <div class="cert-title">${safeCertTitle}</div>
      <div class="cert-sub">${safeCertSub}</div>
      <div class="cert-issued">Uitgereikt aan</div>
      <div class="cert-name">${safeName}</div>
      ${jobTitle ? `<div class="cert-jobtitle">${safeJobTitle}</div>` : ''}
      ${birthdateStr ? `<div class="cert-birthdate">Geboortedatum: ${escapeHtml(birthdateStr)}</div>` : '<div style="height:28px"></div>'}
      <div class="cert-body">${safeCertText}</div>
      <div class="cert-score">${certScore}/${certTotal} &mdash; ${pct}%</div>
      <div class="cert-date">${safeDate}</div>
    </div>
  </body></html>`)
  win.document.close()
  win.focus()
  setTimeout(() => { win.print(); win.close() }, 500)
}

// ── Prose components for ReactMarkdown ────────────────────────────────────────
const proseComponents = {
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 pb-3 border-b-2 border-gray-100 first:mt-0 flex items-center gap-2">
      <span className="w-1 h-6 rounded-full bg-[var(--c-brand)] shrink-0 inline-block" />
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-bold text-gray-800 mt-7 mb-3 flex items-center gap-2">
      <span className="w-0.5 h-4 rounded-full bg-[var(--c-brand)]/40 shrink-0 inline-block" />
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="text-[17px] text-gray-700 leading-[1.9] mb-5">{children}</p>,
  ul: ({ children }) => <ul className="mb-5 space-y-2 ml-1">{children}</ul>,
  ol: ({ children }) => <ol className="mb-5 space-y-2 ml-1 list-decimal list-inside">{children}</ol>,
  li: ({ children }) => (
    <li className="text-[17px] text-gray-700 leading-relaxed flex items-start gap-2">
      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--c-brand)]/60 shrink-0" />
      <span>{children}</span>
    </li>
  ),
  strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
  em: ({ children }) => <em className="italic text-gray-600">{children}</em>,
  blockquote: ({ children }) => (
    <div className="my-6 rounded-xl bg-amber-50 border border-amber-200 px-5 py-5 flex gap-3">
      <span className="text-amber-500 text-lg shrink-0 mt-0.5">💡</span>
      <div className="text-[16px] text-amber-900 leading-relaxed [&_p]:mb-0 [&_p]:text-amber-900">{children}</div>
    </div>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-[var(--c-brand)]/8 border-b border-gray-200">{children}</thead>,
  tbody: ({ children }) => <tbody className="divide-y divide-gray-100">{children}</tbody>,
  th: ({ children }) => <th className="px-3 sm:px-4 py-3 text-left text-[12px] sm:text-[13px] font-bold text-gray-600 uppercase tracking-wide whitespace-nowrap">{children}</th>,
  td: ({ children }) => <td className="px-3 sm:px-4 py-3 text-[15px] sm:text-[16px] text-gray-700">{children}</td>,
  tr: ({ children }) => <tr className="hover:bg-gray-50 transition-colors">{children}</tr>,
  hr: () => <hr className="my-6 border-gray-100" />,
  code: ({ children }) => <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono text-gray-800">{children}</code>,
}

// quiz_label = groepsnaam (modules met hetzelfde label worden gegroepeerd)
// title (gestript) = modulenaam voor de leerling
function parseLabel(m) {
  const name = m.title.replace(/^(?:Module \d+|[AB]\d+|App)\s*[–—-]\s*/i, '')
  return { group: m.quiz_label || null, name }
}

export default function LearnPage() {
  const { t } = useTranslation()
  const [phase, setPhase] = useState('landing')
  const [learner, setLearner] = useState({ name: '', email: '' })
  const [modules, setModules] = useState([])
  const [modulesLoading, setModulesLoading] = useState(true)
  const [modulesError, setModulesError] = useState(false)
  const [moduleIndex, setModuleIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [selfAssess, setSelfAssess] = useState({})
  const [locked, setLocked] = useState({})
  const [revealed, setRevealed] = useState({})
  const [score, setScore] = useState(null)
  const [completedAt, setCompletedAt] = useState(null)
  const [scoreA, setScoreA] = useState(null)
  const [completedAtA, setCompletedAtA] = useState(null)
  const [activePart, setActivePart] = useState(null)
  const [mailState, setMailState] = useState('idle') // idle | sending | done | error
  const [saveModal, setSaveModal] = useState(false)
  const [saveForm, setSaveForm] = useState({ name: '', email: '', privacyAccepted: false, marketingOptIn: false, saving: false, done: false, error: '' })
  const [restoreEmail, setRestoreEmail] = useState('')
  const [restoreState, setRestoreState] = useState(null)
  const [otpFlow, setOtpFlow] = useState(null) // { email, name, codeSent, code, verifying, error }
  const [certData, setCertData] = useState({ firstName: '', lastName: '', birthDate: '', jobTitle: '', email: '', privacyAccepted: false, marketingOptIn: false })
  const [certFormError, setCertFormError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)

  const loadModules = useCallback(() => {
    setModulesLoading(true)
    setModulesError(false)
    return fetch('/api/training/modules')
      .then(r => {
        if (!r.ok) throw new Error('http_' + r.status)
        return r.json()
      })
      .then(rows => setModules(rows.map((m) => ({
        id: `${m.section}-${m.order_index}`,
        dbId: m.id,
        section: m.section,
        order_index: m.order_index,
        title: m.title,
        content: m.content,
        quiz_label: m.quiz_label || null,
      }))))
      .catch(() => setModulesError(true))
      .finally(() => setModulesLoading(false))
  }, [])

  useEffect(() => {
    loadModules()

    const sessionId = (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
    const startTime = Date.now()
    fetch('/api/training/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId }),
    }).catch(() => {})

    function sendEnd() {
      const duration = Math.round((Date.now() - startTime) / 1000)
      navigator.sendBeacon(
        '/api/training/visit-end',
        new Blob([JSON.stringify({ session_id: sessionId, duration_seconds: duration })], { type: 'application/json' })
      )
    }
    const onVisibility = () => { if (document.visibilityState === 'hidden') sendEnd() }
    window.addEventListener('beforeunload', sendEnd)
    document.addEventListener('visibilitychange', onVisibility)

    // Herstel via link: /training?restore=email@example.nl
    const urlEmail = new URLSearchParams(window.location.search).get('restore')
    if (urlEmail) {
      window.history.replaceState({}, '', '/training')
      fetch('/api/training/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: urlEmail }),
      }).then(r => r.json()).then(data => {
        if (data.found) setOtpFlow({ email: urlEmail, name: data.name, codeSent: true, code: '', verifying: false, error: '' })
        else setRestoreState('notfound')
      }).catch(() => setRestoreState('error'))
    }

    return () => {
      window.removeEventListener('beforeunload', sendEnd)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('start')) {
      window.history.replaceState({}, '', '/training')
      return
    }
    const s = loadSaved()
    if (!s) return
    if (s.name) setLearner({ name: s.name, email: s.email || '' })
    if (s.phase) setPhase(s.phase)
    if (s.moduleIndex !== undefined) setModuleIndex(s.moduleIndex)
    if (s.answers) setAnswers(s.answers)
    if (s.selfAssess) setSelfAssess(s.selfAssess)
    if (s.locked) setLocked(s.locked)
    if (s.revealed) setRevealed(s.revealed)
    if (s.score !== undefined && s.score !== null) setScore(s.score)
    if (s.completedAt) setCompletedAt(s.completedAt)
    if (s.scoreA !== undefined && s.scoreA !== null) setScoreA(s.scoreA)
    if (s.completedAtA) setCompletedAtA(s.completedAtA)
    if (s.activePart) setActivePart(s.activePart)
    if (s.certData) setCertData(s.certData)
  }, [])

  // Bewijs van deelname mag nooit te zien/downloaden/mailen zijn zonder geldig
  // e-mailadres en geaccepteerde privacyverklaring — geldt voor elk pad waarop
  // phase 'certificate' bereikt wordt (ook herstelde/oude localStorage-state).
  useEffect(() => {
    if (phase === 'certificate' && !isCertDataComplete(certData)) {
      go('cert-form')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, certData])

  const save = useCallback((overrides = {}) => {
    persist({ name: learner.name, email: learner.email, phase, moduleIndex, answers, selfAssess, locked, revealed, score, completedAt, scoreA, completedAtA, activePart, certData, ...overrides })
  }, [learner, phase, moduleIndex, answers, selfAssess, locked, revealed, score, completedAt, scoreA, completedAtA, activePart, certData])

  function go(newPhase, extra = {}) {
    setPhase(newPhase)
    save({ phase: newPhase, ...extra })
  }

  async function handleSaveProgress(e) {
    e.preventDefault()
    const name = saveForm.name.trim()
    const email = saveForm.email.trim()
    if (!name) return setSaveForm(f => ({ ...f, error: t('learnPage.errorName') }))
    if (!email || !email.includes('@')) return setSaveForm(f => ({ ...f, error: t('learnPage.errorEmail') }))
    if (!saveForm.privacyAccepted) return setSaveForm(f => ({ ...f, error: t('learnPage.errorPrivacy') }))
    setSaveForm(f => ({ ...f, saving: true, error: '' }))
    const progress = loadSaved() || {}
    try {
      const r = await fetch('/api/training/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, progress: { ...progress, name, email }, marketingOptIn: saveForm.marketingOptIn }),
      })
      if (!r.ok) throw new Error()
      setLearner({ name, email })
      persist({ ...(loadSaved() || {}), name, email })
      setSaveForm(f => ({ ...f, saving: false, done: true }))
    } catch {
      setSaveForm(f => ({ ...f, saving: false, error: t('learnPage.errorSave') }))
    }
  }

  async function handleRestore(e) {
    e.preventDefault()
    const email = restoreEmail.trim()
    if (!email || !email.includes('@')) return
    setRestoreState('loading')
    try {
      const r = await fetch('/api/training/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await r.json()
      if (!data.found) return setRestoreState('notfound')
      setRestoreState(null)
      setOtpFlow({ email, name: data.name, codeSent: true, code: '', verifying: false, error: '' })
    } catch {
      setRestoreState('error')
    }
  }

  async function handleOtpVerify(e) {
    e.preventDefault()
    if (!otpFlow?.code?.trim()) return
    setOtpFlow(f => ({ ...f, verifying: true, error: '' }))
    try {
      const r = await fetch('/api/training/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpFlow.email, code: otpFlow.code.trim() }),
      })
      const data = await r.json()
      if (!r.ok || !data.ok) return setOtpFlow(f => ({ ...f, verifying: false, error: data.error || t('learnPage.errorInvalidCode') }))
      const merged = { ...data.progress, name: data.name, email: otpFlow.email }
      persist(merged)
      setLearner({ name: data.name, email: otpFlow.email })
      if (merged.moduleIndex !== undefined) setModuleIndex(merged.moduleIndex)
      if (merged.answers) setAnswers(merged.answers)
      if (merged.selfAssess) setSelfAssess(merged.selfAssess)
      if (merged.locked) setLocked(merged.locked)
      if (merged.revealed) setRevealed(merged.revealed)
      if (merged.score !== undefined && merged.score !== null) setScore(merged.score)
      if (merged.completedAt) setCompletedAt(merged.completedAt)
      if (merged.scoreA !== undefined && merged.scoreA !== null) setScoreA(merged.scoreA)
      if (merged.completedAtA) setCompletedAtA(merged.completedAtA)
      if (merged.activePart) setActivePart(merged.activePart)
      setOtpFlow(null)
      go(merged.phase || 'modules', { moduleIndex: merged.moduleIndex ?? 0 })
    } catch {
      setOtpFlow(f => ({ ...f, verifying: false, error: t('learnPage.errorVerify') }))
    }
  }

  function nextModule() {
    const theorieCount = modules.filter(m => m.section === 'Theorie').length
    if (moduleIndex === theorieCount - 1) {
      const qA = QUIZ_QUESTIONS.filter(q => q.part === 'A')
      const mcScore = qA.filter(q => q.type === 'mc').filter(q => answers[q.id] === q.correct).length
      const openScore = qA.filter(q => q.type === 'open').filter(q => selfAssess[q.id] === true).length
      const total = mcScore + openScore
      const now = new Date().toISOString()
      setScoreA(total); setCompletedAtA(now); setActivePart('A')
      go('result', { scoreA: total, completedAtA: now, activePart: 'A' })
      window.scrollTo(0, 0)
    } else if (moduleIndex < modules.length - 1) {
      const next = moduleIndex + 1
      setModuleIndex(next)
      save({ moduleIndex: next })
      window.scrollTo(0, 0)
    } else {
      const qB = QUIZ_QUESTIONS.filter(q => q.part === 'B')
      const mcScore = qB.filter(q => q.type === 'mc').filter(q => answers[q.id] === q.correct).length
      const openScore = qB.filter(q => q.type === 'open').filter(q => selfAssess[q.id] === true).length
      const total = mcScore + openScore
      const now = new Date().toISOString()
      setScore(total); setCompletedAt(now); setActivePart('B')
      go('result', { score: total, completedAt: now, activePart: 'B' })
      window.scrollTo(0, 0)
    }
  }

  async function sendCertificateEmail({ certTitle, certSub, certScore, certTotal, certDate }) {
    if (!learner.email) return
    setMailState('sending')
    try {
      const r = await fetch('/api/training/certificate-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: learner.email, name: learner.name, certTitle, certSub, certScore, certTotal, certDate }),
      })
      if (!r.ok) throw new Error()
      setMailState('done')
    } catch {
      setMailState('error')
    }
  }

  function resetPartA() {
    const partAIds = QUIZ_QUESTIONS.filter(q => q.part === 'A').map(q => q.id)
    const newAnswers = { ...answers }; const newLocked = { ...locked }
    const newRevealed = { ...revealed }; const newSelfAssess = { ...selfAssess }
    partAIds.forEach(id => { delete newAnswers[id]; delete newLocked[id]; delete newRevealed[id]; delete newSelfAssess[id] })
    setAnswers(newAnswers); setLocked(newLocked); setRevealed(newRevealed); setSelfAssess(newSelfAssess)
    setScoreA(null); setCompletedAtA(null); setActivePart(null)
    go('modules', { moduleIndex: 0, answers: newAnswers, locked: newLocked, revealed: newRevealed, selfAssess: newSelfAssess, scoreA: null, completedAtA: null, activePart: null })
    window.scrollTo(0, 0)
  }
  function prevModule() {
    if (moduleIndex > 0) {
      const prev = moduleIndex - 1
      setModuleIndex(prev)
      save({ moduleIndex: prev })
      window.scrollTo(0, 0)
    }
  }

  function handleMCAnswer(qId, optionIndex) {
    if (locked[qId] !== undefined) return
    const nextAnswers = { ...answers, [qId]: optionIndex }
    const nextLocked = { ...locked, [qId]: true }
    setAnswers(nextAnswers)
    setLocked(nextLocked)
    save({ answers: nextAnswers, locked: nextLocked })
  }

  function handleReveal(qId) {
    const next = { ...revealed, [qId]: true }
    setRevealed(next)
    save({ revealed: next })
  }

  function handleSelfAssess(id, correct) {
    const next = { ...selfAssess, [id]: correct }
    setSelfAssess(next)
    save({ selfAssess: next })
  }

  function resetQuiz() {
    setAnswers({})
    setSelfAssess({})
    setLocked({})
    setRevealed({})
    setScore(null)
    setCompletedAt(null)
    go('quiz', { answers: {}, selfAssess: {}, locked: {}, revealed: {}, score: null, completedAt: null })
    window.scrollTo(0, 0)
  }

  function restart() {
    setPhase('landing')
    setLearner({ name: '', email: '' })
    setModuleIndex(0)
    setAnswers({})
    setSelfAssess({})
    setLocked({})
    setRevealed({})
    setScore(null)
    setCompletedAt(null)
    localStorage.removeItem(STORAGE_KEY)
    window.scrollTo(0, 0)
  }

  // ── OTP HERSTEL ────────────────────────────────────────────────────────────
  if (otpFlow) {
    return (
      <Shell>
        <div className="min-h-screen flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-sm">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-md p-8">
              <div className="text-3xl mb-4 text-center">🔐</div>
              <h2 className="text-2xl font-black text-gray-900 mb-1 text-center">Verificatie</h2>
              <p className="text-sm text-gray-500 mb-6 text-center leading-relaxed">
                Hoi <strong>{otpFlow.name}</strong>! We hebben een code gestuurd naar <strong>{otpFlow.email}</strong>. Vul hem hieronder in.
              </p>
              <form onSubmit={handleOtpVerify} className="space-y-4">
                <input
                  type="text" inputMode="numeric" autoFocus maxLength={6}
                  value={otpFlow.code}
                  onChange={e => setOtpFlow(f => ({ ...f, code: e.target.value, error: '' }))}
                  placeholder="123456"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-center text-2xl font-bold tracking-[0.3em] focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                />
                {otpFlow.error && <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">{otpFlow.error}</p>}
                <button type="submit" disabled={otpFlow.verifying} className="w-full bg-[var(--c-brand)] text-white py-3 rounded-xl font-bold text-sm hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all disabled:opacity-50">
                  {otpFlow.verifying ? t('learnPage.btnVerifying') : t('learnPage.btnConfirmCode')}
                </button>
              </form>
              <button onClick={() => setOtpFlow(null)} className="mt-4 w-full text-xs text-gray-400 hover:text-gray-600 transition text-center">
                {t('learnPage.btnCancel')}
              </button>
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  // ── LANDING ────────────────────────────────────────────────────────────────
  if (phase === 'landing') {
    const saved = loadSaved()
    const hasSaved = saved && saved.phase && saved.phase !== 'landing'
    return (
      <Shell>
        {/* Hero */}
        <div className="bg-gradient-to-br from-[var(--c-brand)]/12 via-white to-amber-50/50 border-b border-gray-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-24 text-center">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[var(--c-brand)] bg-[var(--c-brand)]/10 px-3 sm:px-4 py-2 rounded-full mb-6 sm:mb-8">
              🎓 CLVM Academie
            </span>
            <h1 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight tracking-tight">
              Contract<span className="text-[var(--c-brand)]">beheer</span> &amp;<br className="hidden sm:block" />
              <span className="text-[var(--c-brand)]">Management</span>
            </h1>
            <p className="text-base sm:text-xl text-gray-600 mb-8 sm:mb-12 leading-relaxed max-w-xl mx-auto font-medium">
              Zelfstandige online training op professioneel niveau. Modules → Kennistoets → 2 Bewijzen van Deelname.
            </p>

            {/* Stats — Mobile friendly */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-10 sm:mb-14 max-w-lg mx-auto">
              {[
                ['21', 'Modules', '📚'],
                [String(TOTAL), 'Vragen', '✏️'],
                ['2', 'Bewijzen', '🎓'],
              ].map(([n, l, icon]) => (
                <div key={l} className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow py-4 sm:py-6 px-3 sm:px-4">
                  <div className="text-2xl sm:text-3xl mb-2">{icon}</div>
                  <div className="text-2xl sm:text-3xl font-black text-[var(--c-brand)]">{n}</div>
                  <div className="text-[10px] sm:text-xs text-gray-500 mt-2 font-semibold uppercase tracking-wide">{l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-3 justify-center max-w-sm mx-auto mb-5">
              <button
                onClick={() => { go(hasSaved ? saved.phase : 'intro', { moduleIndex: hasSaved ? (saved.moduleIndex ?? 0) : 0 }); window.scrollTo(0, 0) }}
                className="bg-[var(--c-brand)] text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all shadow-lg shadow-[var(--c-brand)]/25 w-full sm:w-auto"
              >
                {hasSaved ? '▶ Verder gaan' : '▶ Start training'}
              </button>
              {hasSaved && (
                <button onClick={restart} className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border-2 border-gray-200 text-xs sm:text-sm text-gray-600 font-semibold hover:border-gray-300 hover:bg-gray-50 active:scale-95 transition-all w-full sm:w-auto">
                  Opnieuw starten
                </button>
              )}
            </div>

            {/* Delen */}
            <ShareBar />

            {/* Herstel voortgang via e-mail */}
            {/* Tips */}
            <div className="max-w-sm mx-auto mt-5 flex flex-col gap-2">
              <div className="flex items-start gap-2.5 text-left bg-blue-50/70 border border-blue-100 rounded-xl px-4 py-3">
                <span className="text-base shrink-0">🖥️</span>
                <p className="text-[12px] text-blue-800 leading-snug"><strong>Beste ervaring via browser.</strong> Gezien de complexiteit van de leerstof bieden mobiele apparaten een minder optimale weergave.</p>
              </div>
              <div className="flex items-start gap-2.5 text-left bg-green-50/70 border border-green-100 rounded-xl px-4 py-3">
                <span className="text-base shrink-0">💾</span>
                <p className="text-[12px] text-green-800 leading-snug"><strong>Tussentijds opslaan kan.</strong> Je voortgang wordt automatisch bewaard in deze browser. Via een e-mailadres kun je verder op elk apparaat.</p>
              </div>
            </div>

            {!hasSaved && (
              <div className="max-w-sm mx-auto mt-6">
                <details className="group">
                  <summary className="text-xs text-gray-400 cursor-pointer hover:text-gray-600 transition list-none flex items-center justify-center gap-1.5">
                    <span>💾 Voortgang herstellen vanaf ander apparaat</span>
                  </summary>
                  <form onSubmit={handleRestore} className="mt-3 flex gap-2">
                    <input
                      type="email"
                      value={restoreEmail}
                      onChange={e => { setRestoreEmail(e.target.value); setRestoreState(null) }}
                      placeholder="jouw@email.nl"
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                    />
                    <button type="submit" className="px-4 py-2 rounded-lg bg-[var(--c-brand)] text-white text-sm font-semibold hover:bg-[var(--c-brand-hover)] transition">
                      {restoreState === 'loading' ? '…' : t('learnPage.btnRestore')}
                    </button>
                  </form>
                  {restoreState === 'notfound' && <p className="text-xs text-red-500 mt-2">{t('learnPage.errorNotFound')}</p>}
                  {restoreState === 'error' && <p className="text-xs text-red-500 mt-2">{t('learnPage.errorFetch')}</p>}
                </details>
              </div>
            )}
          </div>
        </div>

        {/* Wat leer je */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3 text-center">Wat leer je?</h2>
          <p className="text-center text-gray-500 mb-8 max-w-lg mx-auto text-sm sm:text-base">De training bestaat uit 2 modules, elk afgesloten met een bewijs van deelname.</p>

          {/* Twee-module uitleg */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="flex-1 bg-[var(--c-brand)]/8 rounded-xl p-5 border border-[var(--c-brand)]/15">
              <div className="text-2xl mb-2">📖</div>
              <h3 className="font-black text-[var(--c-brand)] text-base mb-1.5">Module Theorie</h3>
              <p className="text-xs text-gray-600 leading-relaxed">De theoretische basis van Contract en Leveranciersmanagement — van rollen en taken tot strategie, Kraljic en KPI's.</p>
            </div>
            <div className="hidden sm:flex items-center justify-center text-gray-300 font-bold text-2xl shrink-0 px-1">+</div>
            <div className="flex-1 bg-amber-50 rounded-xl p-5 border border-amber-200">
              <div className="text-2xl mb-2">🖥️</div>
              <h3 className="font-black text-amber-700 text-base mb-1.5">Module Praktijk</h3>
              <p className="text-xs text-gray-600 leading-relaxed">De belangrijkste CLM-bedrijfscomponenten die het framework voor Contract en Leveranciersmanagement vormen — hands-on in de applicatie.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-lg hover:border-[var(--c-brand)]/20 transition-all p-6 sm:p-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[var(--c-brand)]/15 flex items-center justify-center text-2xl sm:text-3xl mb-5">📖</div>
              <h3 className="font-black text-gray-900 mb-4 text-lg sm:text-xl">Deel 1 — Theorie</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                {['Verschil contractbeheer ↔ management', 'Vijf rollen en taken', 'Volwassenheidsfasen (1-5)', 'Kraljic-matrix', 'KPI\'s en dashboards'].map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[var(--c-brand)] font-black text-lg shrink-0 leading-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-lg hover:border-amber-400/40 transition-all p-6 sm:p-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-amber-100 flex items-center justify-center text-2xl sm:text-3xl mb-5">🖥️</div>
              <h3 className="font-black text-gray-900 mb-4 text-lg sm:text-xl">Deel 2 — In de App</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                {['Portfolio Dashboard', 'Basis & Classificatie', 'Leverancierscore', 'SLA & Risico\'s', 'AI Lab'].map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-black text-lg shrink-0 leading-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-100 hover:shadow-lg hover:border-purple-400/40 transition-all p-6 sm:p-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-purple-100 flex items-center justify-center text-2xl sm:text-3xl mb-5">🎯</div>
              <h3 className="font-black text-gray-900 mb-4 text-lg sm:text-xl">Deel 3 — Filosofie</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                {['Balanced Scorecard', 'Vier perspectieven', 'Contract strategie', 'Kosten → Partner', 'Integratie app'].map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-purple-600 font-black text-lg shrink-0 leading-none">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  // ── INTRO ─────────────────────────────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <Shell>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-18">

          {/* Header */}
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[var(--c-brand)] bg-[var(--c-brand)]/10 px-3 sm:px-4 py-2 rounded-full mb-6">
              🎓 CLVM Academie
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">Welkom bij de CLVM training</h1>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-xl mx-auto">
              Fijn dat je er bent. Hieronder vind je wat je gaat leren, hoe de training is opgebouwd en hoeveel tijd je ervoor nodig hebt. Je kunt deze pagina achteraf altijd opnieuw lezen.
            </p>
          </div>

          {/* Opbouw */}
          <div className="mb-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 relative">
            <div className="absolute top-0 right-0 w-28 h-28 sm:w-32 sm:h-32 overflow-hidden rounded-tr-2xl pointer-events-none">
              <span className="absolute top-[28px] sm:top-[32px] -right-[42px] sm:-right-[46px] w-[170px] sm:w-[190px] rotate-45 bg-[var(--c-brand)] text-white text-[8px] sm:text-[9px] font-bold tracking-wider uppercase text-center py-1 shadow-sm select-none">
                {t('learnPage.propactRibbon')}
              </span>
            </div>
            <h2 className="font-black text-gray-900 text-lg mb-3 pr-16 sm:pr-20">Hoe zit de training in elkaar?</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              De training bestaat uit twee onderdelen die bewust in volgorde zijn gezet: <strong>eerst de theoretische basis, dan de praktijk in de applicatie</strong>. Wie de theorie begrijpt, herkent direct waarom CLVM zo is ingericht — en omgekeerd: wie weet welke onderwerpen de app behandelt, weet ook hoe contracten in de praktijk professioneel gemanaged worden.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 bg-[var(--c-brand)]/6 rounded-xl border border-[var(--c-brand)]/15 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">📖</span>
                  <span className="font-black text-[var(--c-brand)] text-sm">Module 1 — Theorie</span>
                  <span className="ml-auto text-[10px] text-[var(--c-brand)]/70 font-semibold bg-[var(--c-brand)]/10 px-2 py-0.5 rounded-full whitespace-nowrap">± 60–90 min</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">De bouwstenen van professioneel contractmanagement: wat het is, welke rollen er zijn, hoe je contracten categoriseert, hoe je KPI's inricht — en hoe je dit strategisch stuurt via de Balanced Scorecard.</p>
              </div>
              <div className="hidden sm:flex items-center justify-center text-gray-200 font-bold text-2xl shrink-0 px-1">→</div>
              <div className="flex-1 bg-amber-50 rounded-xl border border-amber-200 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">🖥️</span>
                  <span className="font-black text-amber-700 text-sm">Module 2 — Praktijk in CLVM</span>
                  <span className="ml-auto text-[10px] text-amber-700/70 font-semibold bg-amber-100 px-2 py-0.5 rounded-full whitespace-nowrap">± 45 min</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">Je managet effectief contracten door de applicatie te doorlopen: van het portfolio dashboard als cockpit tot de tabbladen per contract. De structuur van de app volgt direct uit de theorie — zo doorloop je de volledige CLVM-cyclus langs de vier perspectieven van de Balanced Scorecard.</p>
              </div>
            </div>
          </div>

          {/* Waarom via de app */}
          <div className="mb-8 bg-amber-50/70 rounded-2xl border border-amber-100 p-6 sm:p-8">
            <h2 className="font-black text-gray-900 text-lg mb-3">Waarom leren we de praktijk via de CLVM applicatie?</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              CLVM is gebouwd rond alle onderwerpen die professioneel contractmanagement omvat. Elk contract in de applicatie heeft tabbladen voor de doelstellingen, kosten, leverancierstevredenheid, SLA-afspraken, risico's, communicatie en meer. Die structuur is niet willekeurig — die volgt direct uit de theorie.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Het <strong>portfolio dashboard</strong> fungeert daarbij als cockpit: het geeft je vanuit verschillende perspectieven (financieel, kwaliteit, risico, relatie) real-time inzicht in je contractportfolio, zodat je altijd weet waar actie nodig is.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { icon: '🎯', label: 'Doelstellingen' },
                { icon: '💶', label: 'Kosten & budget' },
                { icon: '⭐', label: 'Tevredenheid' },
                { icon: '📋', label: 'SLA-afspraken' },
                { icon: '⚠️', label: "Risico's" },
                { icon: '📊', label: "Dashboard / KPI's" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 bg-white rounded-lg border border-amber-100 px-3 py-2">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs font-semibold text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BSC uitleg */}
          <div className="mb-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
            <h2 className="font-black text-gray-900 text-lg mb-2">Het CLVM-model: gebouwd op de Balanced Scorecard</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              De visie achter CLVM is rechtstreeks afgeleid van de <strong>Balanced Scorecard (BSC)</strong> — een strategie- en meetmethode die organisaties helpt om niet alleen op financiële resultaten te sturen, maar op vier samenhangende perspectieven tegelijk. Pas als je die vier perspectieven in balans houdt, heb je echt structurele grip op je contracten en leveranciersrelaties.
            </p>
            <img src="/training/bsc-exec-summary.png" alt="Executive Summary — Balanced Scorecard" className="w-full rounded-xl border border-gray-100 shadow-sm mb-6" />
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  num: '1', color: 'bg-blue-50 border-blue-200', numColor: 'bg-blue-600',
                  title: 'Financieel perspectief', sub: 'Kosten & Waardebehoud',
                  text: 'Stuurt op de financiële kant van het contract: worden facturen correct uitgevoerd, realiseren we de beoogde besparingen en voorkomen we onbewust waardeverlies (value leakage)?',
                  app: 'Kosten- & budgettabblad, contractwaarde, financiële signalen in het dashboard',
                },
                {
                  num: '2', color: 'bg-green-50 border-green-200', numColor: 'bg-green-600',
                  title: 'Klantperspectief', sub: 'Kwaliteit & Tevredenheid',
                  text: "Kijkt of de interne organisatie en eindgebruikers krijgen wat is afgesproken: worden SLA's nageleefd, is de kwaliteit op peil en is de tevredenheid geborgd?",
                  app: "SLA-tabblad, tevredenheidsmeting, leverancierscore",
                },
                {
                  num: '3', color: 'bg-orange-50 border-orange-200', numColor: 'bg-orange-600',
                  title: 'Interne processen', sub: 'Efficiëntie & Compliance',
                  text: "Richt zich op hoe de samenwerking intern verloopt: zijn processen efficiënt, voldoen we aan wet- en regelgeving en worden risico's proactief beheerd?",
                  app: "Risico's-tabblad, verplichtingen, contractnaleving, overzicht",
                },
                {
                  num: '4', color: 'bg-purple-50 border-purple-200', numColor: 'bg-purple-600',
                  title: 'Leer- en groeiperspectief', sub: 'Innovatie & Relatie',
                  text: 'Evalueert de samenwerking op de lange termijn: daagt de leverancier uit tot innovatie en groeien we samen naar een strategisch partnerschap dat publieke waarde vergroot?',
                  app: 'AI Lab, contractdoelstellingen, evaluatie- en communicatietabblad',
                },
              ].map(p => (
                <div key={p.num} className={`rounded-xl border ${p.color} p-4`}>
                  <div className="flex items-start gap-3 mb-2">
                    <div className={`shrink-0 w-6 h-6 rounded-full ${p.numColor} text-white flex items-center justify-center text-xs font-black`}>{p.num}</div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm leading-tight">{p.title}</p>
                      <p className="text-[11px] text-gray-500 font-medium">{p.sub}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-2">{p.text}</p>
                  <p className="text-[10px] text-gray-400 font-medium"><span className="text-gray-500 font-semibold">In de app: </span>{p.app}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tijdsinschatting */}
          <div className="mb-8 bg-gray-50 rounded-2xl border border-gray-100 p-6 sm:p-8">
            <h2 className="font-black text-gray-900 text-lg mb-5">Hoeveel tijd heb je nodig?</h2>
            <div className="space-y-3">
              {[
                { icon: '📖', part: 'Module 1 — Theorie', detail: '13 modules + kennistoets', time: '± 60 – 90 minuten', color: 'text-[var(--c-brand)]', bg: 'bg-[var(--c-brand)]/6 border-[var(--c-brand)]/15' },
                { icon: '🖥️', part: 'Module 2 — Praktijk', detail: '7 app-modules + kennistoets', time: '± 45 minuten', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
                { icon: '✏️', part: 'Totaal incl. kennistoetsen', detail: `${TOTAL} vragen verdeeld over beide modules`, time: '± 2 – 2,5 uur', color: 'text-gray-600', bg: 'bg-white border-gray-100' },
              ].map(r => (
                <div key={r.part} className={`flex items-center gap-4 rounded-xl border ${r.bg} px-4 py-3`}>
                  <span className="text-xl shrink-0">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`font-black text-sm ${r.color}`}>{r.part}</p>
                    <p className="text-xs text-gray-400">{r.detail}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-700 whitespace-nowrap">{r.time}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 text-center mt-4">Je voortgang wordt automatisch opgeslagen — je kunt de training op elk moment onderbreken en later hervatten.</p>
          </div>

          {/* Onderwerpen gesplitst */}
          <div className="mb-10">
            <h2 className="font-black text-gray-900 text-lg mb-5">Wat behandelen we per onderdeel?</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">📖</span>
                  <h3 className="font-black text-[var(--c-brand)] text-sm">Theorie — wat je leert</h3>
                </div>
                <ul className="space-y-2">
                  {[
                    'Wat is een zakelijk contract en het inkoopproces',
                    'Contractbeheer versus contractmanagement',
                    'Soorten contractvormen',
                    'Het contract als levend document',
                    'Balanced Scorecard: introductie en vier perspectieven',
                    'Strategische waarde van CLM',
                    'Contractvolwassenheidsfasen (niveau 1–5)',
                    'De vijf rollen bij CLM',
                    'Systemen en valkuilen in de praktijk',
                    'Welke contracten actief managen (Kraljic-matrix)',
                    "KPI's, dashboards en stuurinformatie",
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-700">
                      <span className="text-[var(--c-brand)] font-black shrink-0 leading-none">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🖥️</span>
                  <h3 className="font-black text-amber-700 text-sm">Praktijk — wat je leert</h3>
                </div>
                <ul className="space-y-2">
                  {[
                    'Het portfolio dashboard als cockpit voor je contracten',
                    'Basis contractinformatie en classificatie',
                    'De leverancierscore opbouwen en interpreteren',
                    'SLA-afspraken inrichten en monitoren',
                    "Risico's signaleren en opvolgen",
                    'De contractkalender en tijdlijnen beheren',
                    'AI Lab: slimme contractanalyse',
                    "KPI-evaluatie vanuit de vier BSC-perspectieven",
                    'Beheer, toegang en organisatie-instellingen',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2 text-xs text-gray-700">
                      <span className="text-amber-500 font-black shrink-0 leading-none">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pb-4">
            <button
              onClick={() => { go('modules', { moduleIndex: 0 }); window.scrollTo(0, 0) }}
              className="bg-[var(--c-brand)] text-white px-8 sm:px-12 py-4 rounded-2xl font-black text-base hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all shadow-lg shadow-[var(--c-brand)]/25"
            >
              Begin met Module 1 — Theorie →
            </button>
            <p className="text-xs text-gray-400 mt-4">Je kunt deze introductie achteraf altijd herlezen via het menu in de training.</p>
          </div>
        </div>
      </Shell>
    )
  }

  // ── MODULES ────────────────────────────────────────────────────────────────
  if (phase === 'modules') {
    const mod = modules[moduleIndex]
    const total = modules.length
    const pct = total > 0 ? Math.round(((moduleIndex + 1) / total) * 100) : 0
    const isTheory = mod?.section === 'Theorie'
    const theoryModules = modules.filter(m => m.section === 'Theorie')
    const appModules = modules.filter(m => m.section === 'App')
    const isLastTheorieModule = moduleIndex === theoryModules.length - 1

    // Per-module quiz
    const moduleQuestions = QUIZ_QUESTIONS.filter(q => q.moduleKey === mod?.id)
    const moduleQuizDone = moduleQuestions.length === 0 || moduleQuestions.every(q =>
      q.type === 'mc' ? locked[q.id] !== undefined : selfAssess[q.id] !== undefined
    )

    // Navigator: module is "done" when its quiz is complete (or it has none and was visited)
    const isModuleDone = (m) => {
      const mq = QUIZ_QUESTIONS.filter(q => q.moduleKey === m.id)
      if (mq.length === 0) return modules.indexOf(m) < moduleIndex
      return mq.every(q => q.type === 'mc' ? locked[q.id] !== undefined : selfAssess[q.id] !== undefined)
    }

    return (
      <Shell>
        {/* Save modal */}
        {saveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm" onClick={e => { if (e.target === e.currentTarget) setSaveModal(false) }}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-gray-900 text-lg">💾 Voortgang opslaan</h3>
                <button onClick={() => setSaveModal(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">×</button>
              </div>
              {saveForm.done ? (
                <div className="text-center py-4">
                  <div className="text-4xl mb-3">✅</div>
                  <p className="font-bold text-gray-900 mb-1">Opgeslagen!</p>
                  <p className="text-sm text-gray-500">Kom terug via <span className="font-medium text-gray-700">{saveForm.email}</span> om verder te gaan op elk apparaat.</p>
                  <button onClick={() => setSaveModal(false)} className="mt-5 w-full bg-[var(--c-brand)] text-white py-2.5 rounded-xl font-bold text-sm hover:bg-[var(--c-brand-hover)] transition">{t('learnPage.btnClose')}</button>
                </div>
              ) : (
                <form onSubmit={handleSaveProgress} className="space-y-4">
                  <p className="text-sm text-gray-500 leading-relaxed">Sla je voortgang op zodat je later op elk apparaat verder kunt gaan. Geen account nodig.</p>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-2">{t('learnPage.labelFirstName')}</label>
                    <input
                      type="text" autoFocus
                      value={saveForm.name}
                      onChange={e => setSaveForm(f => ({ ...f, name: e.target.value, error: '' }))}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                      placeholder="Jan"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-2">{t('learnPage.labelEmail')}</label>
                    <input
                      type="email"
                      value={saveForm.email}
                      onChange={e => setSaveForm(f => ({ ...f, email: e.target.value, error: '' }))}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                      placeholder="jan@organisatie.nl"
                    />
                  </div>

                  {/* Privacy akkoord */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveForm.privacyAccepted}
                      onChange={e => setSaveForm(f => ({ ...f, privacyAccepted: e.target.checked, error: '' }))}
                      className="mt-0.5 accent-[var(--c-brand)] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs text-gray-700 leading-relaxed">
                      Ik ga akkoord met de{' '}
                      <a href="https://clvm.nl/privacy" target="_blank" rel="noopener noreferrer" className="underline text-[var(--c-brand)]">privacyverklaring</a>
                      {' '}van CLVM Academie. Mijn e-mailadres wordt uitsluitend gebruikt om mijn voortgang op te slaan en te herstellen. *
                    </span>
                  </label>

                  {/* Marketing opt-in */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveForm.marketingOptIn}
                      onChange={e => setSaveForm(f => ({ ...f, marketingOptIn: e.target.checked }))}
                      className="mt-0.5 accent-[var(--c-brand)] w-4 h-4 shrink-0"
                    />
                    <span className="text-xs text-gray-600 leading-relaxed">
                      Ik ontvang graag interessante updates over Contract &amp; Leveranciersmanagement per e-mail. Afmelden kan altijd via de link in elke e-mail.
                    </span>
                  </label>

                  {saveForm.error && <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">{saveForm.error}</p>}
                  <button type="submit" disabled={saveForm.saving} className="w-full bg-[var(--c-brand)] text-white py-3 rounded-xl font-bold text-sm hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all disabled:opacity-50">
                    {saveForm.saving ? t('learnPage.btnSaving') : t('learnPage.btnSaveProgress')}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Sidebar open-knop (zichtbaar als sidebar gesloten is, desktop) */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="hidden sm:flex fixed left-0 top-[56px] z-30 flex-col items-center gap-1 bg-white border border-l-0 border-gray-200 shadow-md rounded-r-lg px-2 py-3 text-base font-bold text-gray-400 hover:text-[var(--c-brand)] hover:border-[var(--c-brand)]/40 transition-all"
            style={{ animation: 'sidebar-nudge 0.5s ease-in-out 1s 2 both' }}>
            <span>▶</span>
          </button>
        )}
        <style>{`
          @keyframes sidebar-nudge {
            0%   { transform: translateX(0) scale(1); box-shadow: var(--tw-shadow); }
            40%  { transform: translateX(6px) scale(1.12); box-shadow: 0 4px 16px rgba(94,89,86,0.25); }
            100% { transform: translateX(0) scale(1); box-shadow: var(--tw-shadow); }
          }
        `}</style>

        <div className="sm:flex">

          {/* Sidebar (desktop only) */}
          <aside
            className={`hidden sm:flex flex-col shrink-0 sticky top-[44px] h-[calc(100vh-44px)] overflow-y-auto overflow-x-hidden border-r border-gray-100 bg-white transition-all duration-200 ${sidebarOpen ? 'w-[320px]' : 'w-0'}`}
          >

            {/* Sidebar header */}
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-100 shrink-0">
              <span className="text-xs font-bold text-gray-700">{t('learnPage.sidebarModules')}</span>
              <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-gray-600 text-sm leading-none font-bold transition-colors">✕</button>
            </div>

            {/* Intro link */}
            <button
              onClick={() => { setPhase('intro'); save({ phase: 'intro' }); window.scrollTo(0, 0) }}
              className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-gray-400 hover:text-[var(--c-brand)] hover:bg-[var(--c-brand)]/5 transition-colors border-b border-gray-50">
              <span className="text-sm shrink-0">📋</span>
              <span className="font-medium">{t('learnPage.linkRereadIntro')}</span>
            </button>

            {/* Voortgang */}
            <div className="px-3 py-2.5 border-b border-gray-100 shrink-0">
              <div className="flex justify-between text-[10px] mb-1.5">
                <span className={`font-semibold ${isTheory ? 'text-[var(--c-brand)]' : 'text-amber-600'}`}>{isTheory ? '📖 Theorie' : '🖥️ App'}</span>
                <span className="text-gray-400">{moduleIndex + 1}/{total}</span>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-500 ${isTheory ? 'bg-[var(--c-brand)]' : 'bg-amber-500'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>

            {/* Theorie modules */}
            <div className="pt-1.5 pb-1">
              <p className="px-3 pb-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">📖 Theorie</p>
              {theoryModules.map((m, idx) => {
                const i = modules.indexOf(m)
                const isCurrent = i === moduleIndex
                const isDone = isModuleDone(m)
                const { group, name } = parseLabel(m)
                const prevGroup = idx > 0 ? parseLabel(theoryModules[idx - 1]).group : null
                const showGroup = group && group !== prevGroup
                const isLast = idx === theoryModules.length - 1
                const indent = group ? 'pl-5' : 'pl-3'
                return (
                  <div key={m.id}>
                    {showGroup && (
                      <p className="pl-3 pr-3 pt-2 pb-0.5 text-[8px] font-bold text-gray-400 uppercase tracking-widest">{group}</p>
                    )}
                    <button
                      onClick={() => { setModuleIndex(i); save({ moduleIndex: i }); window.scrollTo(0, 0) }}
                      title={name}
                      className={`w-full text-left py-1.5 pr-3 flex items-center gap-2 text-[12px] transition-all
                        ${isCurrent
                          ? `${indent === 'pl-5' ? 'pl-[18px]' : 'pl-[10px]'} border-l-2 border-[var(--c-brand)] bg-[var(--c-brand)]/8 text-[var(--c-brand)] font-semibold`
                          : isDone
                            ? `${indent} bg-green-50/60 text-green-800 font-medium hover:bg-green-100/60`
                            : `${indent} text-gray-400 font-medium hover:bg-gray-50 hover:text-gray-600`}`}>
                      {isCurrent ? (
                        <span className="shrink-0 w-4 h-4 rounded-full bg-[var(--c-brand)] flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-white" /></span>
                      ) : isDone ? (
                        <span className="shrink-0 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-[8px] font-bold leading-none">✓</span>
                      ) : (
                        <span className="shrink-0 w-4 h-4 rounded-full border border-gray-200" />
                      )}
                      <span className="truncate">{name}</span>
                    </button>
                    {isLast && (
                      <div className="mx-3 mt-2 mb-1 px-2.5 py-2 rounded-lg bg-amber-50 border border-amber-100 flex items-center gap-2">
                        <span className="text-base shrink-0">🎓</span>
                        <span className="text-[10px] font-semibold text-amber-700 leading-snug">Bewijs van Deelname Theorie beschikbaar na afronden</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* App modules */}
            <div className="pt-1.5 pb-1 border-t border-gray-100">
              <p className="px-3 pb-1 text-[9px] font-bold text-gray-400 uppercase tracking-widest">🖥️ App</p>
              {appModules.map((m, idx) => {
                const i = modules.indexOf(m)
                const isCurrent = i === moduleIndex
                const isDone = isModuleDone(m)
                const { group, name } = parseLabel(m)
                const prevGroup = idx > 0 ? parseLabel(appModules[idx - 1]).group : null
                const showGroup = group && group !== prevGroup
                const isLast = idx === appModules.length - 1
                const indent = group ? 'pl-5' : 'pl-3'
                return (
                  <div key={m.id}>
                    {showGroup && (
                      <p className="pl-3 pr-3 pt-2 pb-0.5 text-[8px] font-bold text-gray-400 uppercase tracking-widest">{group}</p>
                    )}
                    <button
                      onClick={() => { setModuleIndex(i); save({ moduleIndex: i }); window.scrollTo(0, 0) }}
                      title={name}
                      className={`w-full text-left py-1.5 pr-3 flex items-center gap-2 text-[12px] transition-all
                        ${isCurrent
                          ? `${indent === 'pl-5' ? 'pl-[18px]' : 'pl-[10px]'} border-l-2 border-[var(--c-brand)] bg-[var(--c-brand)]/8 text-[var(--c-brand)] font-semibold`
                          : isDone
                            ? `${indent} bg-green-50/60 text-green-800 font-medium hover:bg-green-100/60`
                            : `${indent} text-gray-400 font-medium hover:bg-gray-50 hover:text-gray-600`}`}>
                      {isCurrent ? (
                        <span className="shrink-0 w-4 h-4 rounded-full bg-[var(--c-brand)] flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-white" /></span>
                      ) : isDone ? (
                        <span className="shrink-0 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-[8px] font-bold leading-none">✓</span>
                      ) : (
                        <span className="shrink-0 w-4 h-4 rounded-full border border-gray-200" />
                      )}
                      <span className="truncate">{name}</span>
                    </button>
                    {isLast && (
                      <div className="mx-3 mt-2 mb-1 px-2.5 py-2 rounded-lg bg-amber-50 border border-amber-100 flex items-center gap-2">
                        <span className="text-base shrink-0">🎓</span>
                        <span className="text-[10px] font-semibold text-amber-700 leading-snug">Bewijs van Deelname Praktijk beschikbaar na afronden</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Opslaan */}
            <div className="mt-auto px-3 py-3 border-t border-gray-100 shrink-0">
              <button
                onClick={() => { setSaveForm(f => ({ ...f, done: false, error: '' })); setSaveModal(true) }}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-500 hover:border-[var(--c-brand)] hover:text-[var(--c-brand)] transition-all">
                💾 {learner.email ? t('learnPage.btnSaved') : t('learnPage.btnSave')}
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">

            {/* Mobile nav bar (sticky, kleine schermen) — iOS style */}
            <div className="sm:hidden sticky top-[44px] z-20 bg-white/95 backdrop-blur-xl border-b border-gray-200/80">
              <div className="h-[2px] bg-gray-100">
                <div className={`h-full transition-all duration-500 ${isTheory ? 'bg-[var(--c-brand)]' : 'bg-amber-500'}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="flex items-center px-1" style={{ height: '52px' }}>
                <button
                  onClick={() => setMobileNavOpen(true)}
                  className="flex items-center gap-1 px-3 h-full text-[var(--c-brand)] active:opacity-50 transition-opacity shrink-0"
                >
                  <svg viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="w-5 h-4">
                    <line x1="2" y1="2" x2="20" y2="2"/>
                    <line x1="2" y1="8" x2="20" y2="8"/>
                    <line x1="2" y1="14" x2="20" y2="14"/>
                  </svg>
                  <span className="text-[15px]">Modules</span>
                </button>
                <div className="flex-1 min-w-0 text-center px-2">
                  <p className="text-[11px] font-medium leading-none mb-0.5" style={{ color: isTheory ? 'var(--c-brand)' : '#d97706' }}>
                    {isTheory ? 'Theorie' : 'App'} {moduleIndex + 1}/{total}
                  </p>
                  <p className="text-[13px] font-semibold text-gray-900 truncate leading-tight"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                    {mod?.title.replace(/^(?:Module \d+|[AB]\d+|App)\s*[–—-]\s*/i, '')}
                  </p>
                </div>
                <button
                  onClick={() => { setSaveForm(f => ({ ...f, done: false, error: '' })); setSaveModal(true) }}
                  className="flex items-center justify-center px-3 h-full text-[var(--c-brand)] active:opacity-50 transition-opacity shrink-0 text-xl"
                >
                  💾
                </button>
              </div>
            </div>

            {/* Mobile nav bottom sheet */}
            {mobileNavOpen && (
              <div
                className="sm:hidden fixed inset-0 z-40 flex flex-col justify-end bg-black/50"
                onClick={() => setMobileNavOpen(false)}
              >
                <div
                  className="bg-white rounded-t-2xl shadow-2xl max-h-[82vh] flex flex-col"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
                    <span className="text-sm font-bold text-gray-800">Alle modules</span>
                    <button onClick={() => setMobileNavOpen(false)} className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-sm active:scale-95 transition-transform">✕</button>
                  </div>
                  <div className="overflow-y-auto flex-1 p-3 pb-8">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">📖 Theorie</p>
                    <div className="space-y-1">
                      {theoryModules.map((m, idx) => {
                        const i = modules.indexOf(m)
                        const isCurrent = i === moduleIndex
                        const isDone = isModuleDone(m)
                        const { group, name } = parseLabel(m)
                        const prevGroup = idx > 0 ? parseLabel(theoryModules[idx - 1]).group : null
                        const showGroup = group && group !== prevGroup
                        const indent = group ? 'pl-7' : 'pl-3'
                        return (
                          <div key={m.id}>
                            {showGroup && (
                              <p className="px-3 pt-3 pb-0.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{group}</p>
                            )}
                            <button
                              onClick={() => { setModuleIndex(i); save({ moduleIndex: i }); setMobileNavOpen(false); window.scrollTo(0, 0) }}
                              className={`w-full text-left py-3 pr-3 rounded-xl flex items-center gap-3 transition-all text-[15px] active:scale-[0.98]
                                ${indent}
                                ${isCurrent ? 'bg-[var(--c-brand)]/10 text-[var(--c-brand)] font-semibold'
                                  : isDone ? 'bg-green-50 text-green-800 font-medium'
                                  : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                              {isCurrent ? (
                                <span className="shrink-0 w-5 h-5 rounded-full bg-[var(--c-brand)] flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-white" /></span>
                              ) : isDone ? (
                                <span className="shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white text-[9px] font-bold leading-none">✓</span>
                              ) : (
                                <span className="shrink-0 w-5 h-5 rounded-full border-2 border-gray-200" />
                              )}
                              <span>{name}</span>
                            </button>
                          </div>
                        )
                      })}
                      <div className="mt-2 mx-1 px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-100 flex items-center gap-2">
                        <span className="text-base shrink-0">🎓</span>
                        <span className="text-xs font-semibold text-amber-700 leading-snug">Certificaat Theorie beschikbaar na afronden</span>
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1 mt-5">🖥️ App</p>
                    <div className="space-y-1">
                      {appModules.map((m, idx) => {
                        const i = modules.indexOf(m)
                        const isCurrent = i === moduleIndex
                        const isDone = isModuleDone(m)
                        const { group, name } = parseLabel(m)
                        const prevGroup = idx > 0 ? parseLabel(appModules[idx - 1]).group : null
                        const showGroup = group && group !== prevGroup
                        const isLast = idx === appModules.length - 1
                        const indent = group ? 'pl-7' : 'pl-3'
                        return (
                          <div key={m.id}>
                            {showGroup && (
                              <p className="px-3 pt-3 pb-0.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">{group}</p>
                            )}
                            <button
                              onClick={() => { setModuleIndex(i); save({ moduleIndex: i }); setMobileNavOpen(false); window.scrollTo(0, 0) }}
                              className={`w-full text-left py-3 pr-3 rounded-xl flex items-center gap-3 transition-all text-[15px] active:scale-[0.98]
                                ${indent}
                                ${isCurrent ? 'bg-[var(--c-brand)]/10 text-[var(--c-brand)] font-semibold'
                                  : isDone ? 'bg-green-50 text-green-800 font-medium'
                                  : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                              {isCurrent ? (
                                <span className="shrink-0 w-5 h-5 rounded-full bg-[var(--c-brand)] flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-white" /></span>
                              ) : isDone ? (
                                <span className="shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white text-[9px] font-bold leading-none">✓</span>
                              ) : (
                                <span className="shrink-0 w-5 h-5 rounded-full border-2 border-gray-200" />
                              )}
                              <span>{name}</span>
                            </button>
                            {isLast && (
                              <div className="mt-2 mx-1 px-3 py-2.5 rounded-xl bg-amber-50 border border-amber-100 flex items-center gap-2">
                                <span className="text-base shrink-0">🎓</span>
                                <span className="text-xs font-semibold text-amber-700 leading-snug">Certificaat App beschikbaar na afronden</span>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 sm:py-8">

          {/* Article — Mobile responsive */}
          {mod ? (
            <article className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6 sm:mb-8">
              <div className={`px-4 sm:px-8 py-4 sm:py-6 border-b border-gray-100 ${isTheory ? 'bg-[var(--c-brand)]/6' : 'bg-amber-50/70'}`}>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${isTheory ? 'text-[var(--c-brand)]' : 'text-amber-600'}`}>
                    {isTheory ? '📖 Deel 1 · Theorie' : '🖥️ Deel 2 · In de app'}
                  </span>
                  {mod.quiz_label && (
                    <>
                      <span className="text-gray-300 text-xs">·</span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${isTheory ? 'bg-[var(--c-brand)]/10 text-[var(--c-brand)]' : 'bg-amber-100 text-amber-700'}`}>
                        {mod.quiz_label}
                      </span>
                    </>
                  )}

                </div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 leading-tight">
                  {mod.title.replace(/^(?:Module \d+|[AB]\d+)\s*[–—-]\s*/, '')}
                </h1>
              </div>
              <div className="px-4 sm:px-8 py-6 sm:py-8 max-w-none">
                {mod.content?.trimStart().startsWith('<')
                  ? <div className="learn-html" dangerouslySetInnerHTML={{ __html: sanitizeRichText(mod.content) }} />
                  : <ReactMarkdown components={proseComponents} remarkPlugins={[remarkGfm]}>{mod.content}</ReactMarkdown>
                }
              </div>
            </article>
          ) : modulesError ? (
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-12 mb-6 text-center text-gray-400 text-sm">
              <div className="text-4xl sm:text-5xl mb-3">⚠️</div>
              <p className="font-medium mb-4">{t('learnPage.modulesLoadError')}</p>
              <button
                type="button"
                onClick={loadModules}
                className="bg-[var(--c-brand)] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[var(--c-brand-hover)] transition"
              >
                {t('learnPage.modulesRetryBtn')}
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-12 mb-6 text-center text-gray-400 text-sm">
              <div className="text-4xl sm:text-5xl mb-3">⏳</div>
              <p className="font-medium">{t('learnPage.modulesLoading')}</p>
            </div>
          )}

          {/* Inline module quiz — Mobile friendly */}
          {moduleQuestions.length > 0 && (
            <div className="mb-6 sm:mb-8">
              <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className={`px-4 sm:px-6 py-4 border-b border-gray-100 ${moduleQuizDone ? 'bg-green-50' : 'bg-gray-50/70'}`}>
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg sm:text-xl">{moduleQuizDone ? '✅' : '✏️'}</span>
                    <div>
                      {(mod?.quiz_label || moduleQuestions[0]?.label) && (
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--c-brand)] mb-0.5">
                          {mod?.quiz_label || moduleQuestions[0].label}
                        </p>
                      )}
                      <h3 className="text-sm sm:text-base font-bold text-gray-700">
                        {moduleQuizDone ? t('learnPage.quizDone') : `${moduleQuestions.length} ${moduleQuestions.length === 1 ? t('learnPage.quizQuestion') : t('learnPage.quizQuestions')}`}
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-5 space-y-4">
                  {moduleQuestions.map((q) => {
                    const isLocked = locked[q.id] !== undefined
                    const isRevealed = revealed[q.id]
                    const isAssessed = selfAssess[q.id] !== undefined
                    const isCorrectMC = q.type === 'mc' && answers[q.id] === q.correct

                    if (q.type === 'mc') {
                      return (
                        <div key={q.id} className={`rounded-xl border overflow-hidden transition-all
                          ${isLocked ? (isCorrectMC ? 'border-green-300' : 'border-red-300') : 'border-gray-200'}`}>
                          {isLocked && (
                            <div className={`px-4 py-1.5 text-xs font-bold ${isCorrectMC ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                              {isCorrectMC ? t('learnPage.answerCorrect') : t('learnPage.answerWrong')}
                            </div>
                          )}
                          <div className="p-5">
                            <p className="text-[16px] font-semibold text-gray-900 mb-4">{q.question}</p>
                            <div className="space-y-2">
                              {q.options.map((opt, i) => {
                                let cls = 'flex items-start gap-3 p-3 rounded-xl text-sm transition '
                                if (!isLocked) {
                                  cls += answers[q.id] === i
                                    ? 'bg-[var(--c-brand)]/10 border-2 border-[var(--c-brand)]/40 cursor-pointer'
                                    : 'border-2 border-transparent hover:bg-gray-50 cursor-pointer'
                                } else if (i === q.correct) {
                                  cls += 'bg-green-50 border-2 border-green-300'
                                } else if (i === answers[q.id]) {
                                  cls += 'bg-red-50 border-2 border-red-200'
                                } else {
                                  cls += 'border-2 border-transparent opacity-40'
                                }
                                return (
                                  <label key={i} className={cls} style={isLocked ? { pointerEvents: 'none' } : { cursor: 'pointer' }}>
                                    <input
                                      type="radio" name={`mq${q.id}`} value={i}
                                      checked={answers[q.id] === i}
                                      onChange={() => handleMCAnswer(q.id, i)}
                                      className="mt-0.5 accent-[var(--c-brand)] shrink-0"
                                      disabled={isLocked}
                                    />
                                    <span className={`flex-1 text-[15px] ${i === q.correct && isLocked ? 'text-green-800 font-semibold' : i === answers[q.id] && isLocked && i !== q.correct ? 'text-red-700 line-through' : 'text-gray-700'}`}>
                                      <span className="text-gray-400 text-xs mr-1">{String.fromCharCode(97 + i)})</span> {opt}
                                    </span>
                                    {isLocked && i === q.correct && <span className="text-xs text-green-700 font-bold whitespace-nowrap bg-green-100 px-2 py-0.5 rounded-full">{t('learnPage.answerCorrectLabel')}</span>}
                                    {isLocked && i === answers[q.id] && i !== q.correct && <span className="text-xs text-red-500 whitespace-nowrap">{t('learnPage.answerYourChoice')}</span>}
                                  </label>
                                )
                              })}
                            </div>
                          </div>
                        </div>
                      )
                    }

                    return (
                      <div key={q.id} className={`rounded-xl border overflow-hidden transition-all
                        ${isAssessed ? (selfAssess[q.id] ? 'border-green-300' : 'border-red-300') : 'border-gray-200'}`}>
                        {isAssessed && (
                          <div className={`px-4 py-1.5 text-xs font-bold ${selfAssess[q.id] ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                            {selfAssess[q.id] ? t('learnPage.markedCorrect') : t('learnPage.markedWrong')}
                          </div>
                        )}
                        <div className="p-5">
                          <p className="text-[16px] font-semibold text-gray-900 mb-4">{q.question}</p>
                          <textarea
                            rows={3}
                            value={answers[q.id] || ''}
                            onChange={e => !isRevealed && setAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                            disabled={isRevealed}
                            placeholder={t('learnPage.answerPlaceholder')}
                            className="w-full border-2 border-gray-100 rounded-xl px-4 py-3 text-[15px] focus:outline-none focus:border-[var(--c-brand)]/40 resize-none disabled:bg-gray-50 disabled:text-gray-400 mb-3 transition"
                          />
                          {!isRevealed ? (
                            <button
                              type="button"
                              onClick={() => handleReveal(q.id)}
                              disabled={!answers[q.id]?.trim()}
                              className="px-5 py-2.5 rounded-xl border-2 border-[var(--c-brand)] text-[var(--c-brand)] text-xs font-bold hover:bg-[var(--c-brand)]/5 transition disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              {t('learnPage.btnRevealAnswer')}
                            </button>
                          ) : (
                            <div className="space-y-3">
                              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                                <p className="text-xs font-bold text-amber-700 mb-1.5 uppercase tracking-wide">{t('learnPage.modelAnswerLabel')}</p>
                                <p className="text-[15px] text-amber-900 leading-relaxed">{q.modelAnswer}</p>
                              </div>
                              {!isAssessed ? (
                                <div className="flex gap-2">
                                  <button type="button" onClick={() => handleSelfAssess(q.id, true)} className="flex-1 py-2.5 rounded-xl border-2 border-green-200 text-green-700 text-xs font-bold hover:bg-green-50 transition">
                                    {t('learnPage.btnSelfCorrect')}
                                  </button>
                                  <button type="button" onClick={() => handleSelfAssess(q.id, false)} className="flex-1 py-2.5 rounded-xl border-2 border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 transition">
                                    {t('learnPage.btnSelfWrong')}
                                  </button>
                                </div>
                              ) : (
                                <div className={`text-xs font-bold rounded-xl px-4 py-2.5 flex items-center ${selfAssess[q.id] ? 'text-green-700 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                                  {selfAssess[q.id] ? t('learnPage.markedCorrect') : t('learnPage.markedWrong')}
                                  <button type="button" onClick={() => setSelfAssess(s => { const n = { ...s }; delete n[q.id]; return n })} className="ml-auto underline opacity-50 font-normal text-[11px]">{t('learnPage.btnChange')}</button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Navigation — iOS-style sticky bottom bar */}
          <div className="sticky bottom-0 -mx-4 sm:mx-0 px-3 sm:px-0"
            style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
            <div className="bg-white/90 backdrop-blur-xl border-t border-gray-200/80 sm:bg-transparent sm:border-0 sm:backdrop-blur-none flex gap-2 sm:gap-3 items-center pt-2 pb-1 sm:py-4 sm:bg-gradient-to-t sm:from-gray-50 sm:via-gray-50">
            <button
              onClick={prevModule}
              disabled={moduleIndex === 0}
              className="flex-1 sm:flex-none px-4 sm:px-6 rounded-xl sm:rounded-xl border border-gray-200 bg-white sm:bg-transparent text-[17px] sm:text-base font-semibold text-gray-500 active:opacity-50 sm:hover:border-gray-300 sm:hover:bg-gray-100 disabled:opacity-25 disabled:cursor-not-allowed transition-opacity"
              style={{ height: '50px', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              {t('learnPage.btnPrev')}
            </button>
            <div className="hidden sm:flex flex-1 items-center justify-center text-xs text-gray-400 font-medium">
              {moduleIndex + 1} / {total}
            </div>
            <button
              onClick={nextModule}
              disabled={!moduleQuizDone}
              style={{ height: '50px', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              className={`flex-1 sm:flex-none px-4 sm:px-8 rounded-xl text-[17px] sm:text-base font-semibold transition-opacity active:opacity-80 ${
                !moduleQuizDone
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : (isLastTheorieModule || moduleIndex === modules.length - 1)
                    ? 'bg-gradient-to-r from-[var(--c-brand)] to-amber-500 text-white shadow-lg shadow-[var(--c-brand)]/25'
                    : 'bg-[var(--c-brand)] text-white shadow-md shadow-[var(--c-brand)]/20'
              }`}
            >
              {!moduleQuizDone
                ? t('learnPage.btnAnswerFirst')
                : isLastTheorieModule
                  ? t('learnPage.btnTheoryResult')
                  : moduleIndex < modules.length - 1
                    ? t('learnPage.btnNext')
                    : t('learnPage.btnAppResult')}
            </button>
            </div>
          </div>
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  // ── QUIZ (legacy redirect) ─────────────────────────────────────────────────
  if (phase === 'quiz') {
    go('modules', { moduleIndex: modules.length > 0 ? modules.length - 1 : 0 })
    return null
  }

  // ── RESULT ────────────────────────────────────────────────────────────────
  if (phase === 'result') {
    const isPartA = activePart === 'A'
    const legacyMode = !activePart && score !== null
    const curScore = legacyMode ? score : (isPartA ? scoreA : score) ?? 0
    const curTotal = legacyMode ? TOTAL : (isPartA ? TOTAL_A : TOTAL_B)
    const curPass  = legacyMode ? PASS_THRESHOLD : (isPartA ? PASS_A : PASS_B)
    const curDate  = legacyMode ? completedAt : (isPartA ? completedAtA : completedAt)
    const passed = curScore >= curPass
    const pct = curTotal > 0 ? Math.round((curScore / curTotal) * 100) : 0
    const date = curDate ? new Date(curDate).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
    const partLabel = isPartA ? 'Theorie' : 'App'

    return (
      <Shell>
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-8 sm:py-16">
          <div className={`rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center mb-6 sm:mb-8 ${passed ? 'bg-gradient-to-br from-green-50 via-green-50 to-emerald-100 border border-green-200' : 'bg-gradient-to-br from-orange-50 via-orange-50 to-amber-100 border border-amber-200'}`}>
            <div className="text-7xl sm:text-8xl mb-3 sm:mb-4 animate-bounce">{passed ? '🏆' : '📖'}</div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-1 sm:mb-2">{passed ? 'Geslaagd!' : 'Bijna!'}</h2>
            {!legacyMode && <p className="text-xs font-bold uppercase tracking-widest text-[var(--c-brand)] mb-2">{isPartA ? '📖 Deel 1 — Theorie' : '🖥️ Deel 2 — App'}</p>}
            <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8 font-medium">{date}</p>

            <div className="bg-white/90 backdrop-blur rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8">
              <div className="flex items-end justify-center gap-1 sm:gap-2 mb-3 sm:mb-4">
                <span className="text-7xl sm:text-8xl font-black text-[var(--c-brand)]">{curScore}</span>
                <span className="text-3xl sm:text-4xl text-gray-300 mb-2 sm:mb-4">/ {curTotal}</span>
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium mb-4 sm:mb-5">{t('learnPage.scorePercent', { pct, threshold: Math.round(curPass / curTotal * 100) })}</div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all duration-700 ${passed ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
              {passed
                ? `${learner.name ? learner.name + ', g' : 'G'}oed gedaan! 🎉 ${legacyMode ? 'Je training is compleet.' : isPartA ? 'Deel 1 afgerond — ga door naar de app-modules.' : 'Alle modules afgerond!'}`
                : `${learner.name ? learner.name + ', je' : 'Je'} bent heel dicht bij! ${curPass}/${curTotal} nodig.`}
            </p>
          </div>

          {passed ? (
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <button
                onClick={() => {
                  const part = isPartA ? 'A' : 'B'
                  setActivePart(part)
                  go(isCertDataComplete(certData) ? 'certificate' : 'cert-form', { activePart: part })
                }}
                className="w-full bg-gradient-to-r from-[var(--c-brand)] to-amber-500 text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-base hover:shadow-lg hover:shadow-[var(--c-brand)]/40 active:scale-95 transition-all shadow-lg shadow-[var(--c-brand)]/20"
              >
                🎓 Haal je {legacyMode ? '' : partLabel + ' '}bewijs van deelname
              </button>
              {isPartA && (
                <button
                  onClick={() => { const fi = modules.filter(m => m.section === 'Theorie').length; setModuleIndex(fi); go('modules', { moduleIndex: fi }) }}
                  className="w-full bg-white border-2 border-[var(--c-brand)] text-[var(--c-brand)] py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-base hover:bg-[var(--c-brand)]/5 active:scale-95 transition-all"
                >
                  🖥️ Ga door naar App-modules →
                </button>
              )}
              {!isPartA && !legacyMode && scoreA !== null && scoreA >= PASS_A && (
                <button onClick={() => { setActivePart('A'); go('certificate', { activePart: 'A' }) }} className="text-xs sm:text-sm text-[var(--c-brand)] hover:underline font-semibold text-center py-2">
                  📄 Bekijk ook je Theorie-bewijs
                </button>
              )}
              <button onClick={() => go('modules', { moduleIndex: 0 })} className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition font-medium text-center py-3">
                {t('learnPage.btnRepeatModules')}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <button
                onClick={isPartA ? resetPartA : resetQuiz}
                className="w-full bg-[var(--c-brand)] text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-base hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all shadow-lg shadow-[var(--c-brand)]/20"
              >
                {t('learnPage.btnRetryQuiz')}
              </button>
              <button onClick={() => { go('modules', { moduleIndex: 0 }); setModuleIndex(0) }} className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition font-medium text-center py-3">
                {t('learnPage.btnCheckModules')}
              </button>
            </div>
          )}
        </div>
      </Shell>
    )
  }

  // ── CERT FORM ──────────────────────────────────────────────────────────────
  if (phase === 'cert-form') {
    function handleCertFormSubmit(e) {
      e.preventDefault()
      const email = certData.email.trim()
      if (!certData.firstName.trim()) return setCertFormError(t('learnPage.certFormErrFirstName'))
      if (!certData.lastName.trim()) return setCertFormError(t('learnPage.certFormErrLastName'))
      if (!certData.birthDate.trim()) return setCertFormError(t('learnPage.certFormErrBirthDate'))
      if (!email) return setCertFormError(t('learnPage.certFormErrEmail'))
      if (!email.includes('@')) return setCertFormError(t('learnPage.errorEmail'))
      if (!certData.privacyAccepted) return setCertFormError(t('learnPage.certFormErrPrivacy'))
      setCertFormError('')
      const fullName = `${certData.firstName} ${certData.lastName}`.trim()
      const newCertData = { ...certData, email }
      const name = learner.name || fullName
      setCertData(newCertData)
      setLearner({ name, email })
      fetch('/api/training/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, progress: { ...(loadSaved() || {}), certData: newCertData }, marketingOptIn: certData.marketingOptIn }),
      }).catch(() => {})
      // name/email als overrides meegeven aan go(): learner-state is door setLearner
      // hierboven nog niet bijgewerkt in deze closure (React batcht), dus save()
      // binnen go() zou anders de oude (lege) waarden persisteren.
      go('certificate', { certData: newCertData, name, email })
    }
    return (
      <Shell>
        <div className="min-h-screen flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-sm">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-md p-8">
              <div className="text-3xl mb-4 text-center">🎓</div>
              <h2 className="text-2xl font-black text-gray-900 mb-1 text-center">{t('learnPage.certFormTitle')}</h2>
              <p className="text-sm text-gray-500 mb-6 text-center leading-relaxed">
                {t('learnPage.certFormSubtitle')}
              </p>
              <form onSubmit={handleCertFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{t('learnPage.labelFirstName')} *</label>
                  <input
                    type="text" autoFocus
                    value={certData.firstName}
                    onChange={e => { setCertData(d => ({ ...d, firstName: e.target.value })); setCertFormError('') }}
                    placeholder="Jan"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{t('learnPage.labelLastName')}</label>
                  <input
                    type="text"
                    value={certData.lastName}
                    onChange={e => { setCertData(d => ({ ...d, lastName: e.target.value })); setCertFormError('') }}
                    placeholder="de Vries"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{t('learnPage.labelBirthDate')}</label>
                  <input
                    type="date"
                    value={certData.birthDate}
                    onChange={e => { setCertData(d => ({ ...d, birthDate: e.target.value })); setCertFormError('') }}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{t('learnPage.labelJobTitle')}</label>
                  <input
                    type="text"
                    value={certData.jobTitle}
                    onChange={e => setCertData(d => ({ ...d, jobTitle: e.target.value }))}
                    placeholder="bijv. Contractmanager"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-1.5">{t('learnPage.certFormLabelEmail')}</label>
                  <input
                    type="email"
                    value={certData.email}
                    onChange={e => { setCertData(d => ({ ...d, email: e.target.value })); setCertFormError('') }}
                    placeholder="naam@bedrijf.nl"
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-brand)]/30 focus:border-[var(--c-brand)] transition"
                  />
                </div>

                {/* Privacy statement */}
                <div className="rounded-xl border border-gray-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(o => !o)}
                    className="w-full flex items-center justify-between px-4 py-3 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition"
                  >
                    <span>{t('learnPage.privacyToggle')}</span>
                    <span className="text-gray-400">{privacyOpen ? '▲' : '▼'}</span>
                  </button>
                  {privacyOpen && (
                    <div className="px-4 pb-4 text-xs text-gray-600 leading-relaxed space-y-2 border-t border-gray-100 pt-3">
                      <p><strong>Wie zijn wij?</strong><br />CLVM verzorgt de CLVM Academie, een gratis online training voor Contract &amp; Leveranciersmanagement. Contact: <a href="mailto:info@clvm.nl" className="underline">info@clvm.nl</a></p>
                      <p><strong>Welke gegevens verwerken wij?</strong><br />Voornaam, achternaam, geboortedatum, functie (optioneel) en e-mailadres.</p>
                      <p><strong>Waarvoor?</strong></p>
                      <ul className="list-disc ml-4 space-y-1">
                        <li><strong>Bewijs van Deelname</strong> — naam, geboortedatum en functie worden op het bewijs vermeld.</li>
                        <li><strong>Voortgang opslaan</strong> — e-mailadres om training te bewaren en te herstellen.</li>
                        <li><strong>Bewijs van Deelname per mail</strong> — op verzoek sturen wij jouw bewijs toe.</li>
                        <li><strong>Nieuwsbrief</strong> (alleen met toestemming) — interessante updates over contractmanagement. Afmelden kan altijd via de link in elke e-mail.</li>
                      </ul>
                      <p><strong>Bewaartermijn</strong><br />Zolang je gebruikmaakt van de CLVM Academie. Verwijdering aanvragen via <a href="mailto:info@clvm.nl" className="underline">info@clvm.nl</a>.</p>
                      <p><strong>Jouw rechten</strong><br />Recht op inzage, rectificatie en verwijdering. Neem contact op via <a href="mailto:info@clvm.nl" className="underline">info@clvm.nl</a>.</p>
                    </div>
                  )}
                </div>

                {/* Privacy akkoord */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={certData.privacyAccepted}
                    onChange={e => { setCertData(d => ({ ...d, privacyAccepted: e.target.checked })); setCertFormError('') }}
                    className="mt-0.5 accent-[var(--c-brand)] w-4 h-4 shrink-0"
                  />
                  <span className="text-xs text-gray-700 leading-relaxed">
                    Ik heb de privacyverklaring gelezen en ga akkoord met de verwerking van mijn gegevens. *
                  </span>
                </label>

                {/* Marketing opt-in */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={certData.marketingOptIn}
                    onChange={e => setCertData(d => ({ ...d, marketingOptIn: e.target.checked }))}
                    className="mt-0.5 accent-[var(--c-brand)] w-4 h-4 shrink-0"
                  />
                  <span className="text-xs text-gray-600 leading-relaxed">
                    Ik ontvang graag interessante updates over Contract &amp; Leveranciersmanagement per e-mail. Afmelden kan altijd.
                  </span>
                </label>

                {certFormError && <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">{certFormError}</p>}
                <button type="submit" className="w-full bg-[var(--c-brand)] text-white py-3 rounded-xl font-bold text-sm hover:bg-[var(--c-brand-hover)] active:scale-95 transition-all">
                  {t('learnPage.btnCreateCert')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </Shell>
    )
  }

  // ── CERTIFICATE ────────────────────────────────────────────────────────────
  if (phase === 'certificate') {
    const isPartA = activePart === 'A'
    const legacyMode = !activePart
    const certScore = legacyMode ? score : (isPartA ? scoreA : score)
    const certTotal = legacyMode ? TOTAL : (isPartA ? TOTAL_A : TOTAL_B)
    const certDateRaw = legacyMode ? completedAt : (isPartA ? completedAtA : completedAt)
    const certTitle = legacyMode ? 'Bewijs van Deelname' : (isPartA ? 'Bewijs van Deelname Theorie' : 'Bewijs van Deelname Praktijk')
    const certSub = legacyMode ? 'Contractbeheer & Contractmanagement' : (isPartA ? 'Contractbeheer & Contractmanagement — Theorie' : 'CLM App — Contractmanagement Praktijk')
    const certText = legacyMode
      ? 'voor het succesvol afronden van de online training Contractbeheer & Contractmanagement.'
      : isPartA
        ? 'voor het succesvol afronden van het theoriedeel van de online training Contractbeheer & Contractmanagement.'
        : 'voor het succesvol afronden van het praktijkdeel van de online training CLM App — Contractmanagement Praktijk.'
    const date = certDateRaw
      ? new Date(certDateRaw).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })
      : new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })

    return (
      <Shell>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">🎓 {certTitle}</h2>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <button
                onClick={() => printCertificate({
                  name: certData.firstName || certData.lastName ? `${certData.firstName} ${certData.lastName}`.trim() : learner.name || '—',
                  jobTitle: certData.jobTitle,
                  birthDate: certData.birthDate,
                  certTitle, certSub, certText, certScore, certTotal, date,
                })}
                className="px-4 py-2.5 rounded-lg sm:rounded-xl border-2 border-gray-200 text-xs sm:text-sm font-bold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                <span className="hidden sm:inline">PDF</span>
              </button>
              {learner.email ? (
                <button
                  onClick={() => { setMailState('idle'); sendCertificateEmail({ certTitle, certSub, certScore, certTotal, certDate: date }) }}
                  disabled={mailState === 'sending' || mailState === 'done'}
                  className={`px-4 py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                    mailState === 'done' ? 'bg-green-100 text-green-700 border-2 border-green-200' :
                    mailState === 'error' ? 'bg-red-100 text-red-600 border-2 border-red-200' :
                    'border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {mailState === 'sending' ? '…' : mailState === 'done' ? t('learnPage.mailSent') : mailState === 'error' ? t('learnPage.mailFailed') : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      <span className="hidden sm:inline">{t('learnPage.btnSendMail')}</span>
                      <span className="sm:hidden">Mail</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={() => { setSaveForm(f => ({ ...f, done: false, error: '' })); setSaveModal(true) }}
                  className="px-4 py-2.5 rounded-lg sm:rounded-xl border-2 border-dashed border-gray-200 text-xs sm:text-sm font-bold text-gray-400 hover:border-gray-300 hover:text-gray-600 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <span className="hidden sm:inline">{t('learnPage.btnSaveForMail')}</span>
                  <span className="sm:hidden">Mail</span>
                </button>
              )}
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://clvm.nl/training')}`}
                target="_blank" rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg sm:rounded-xl bg-[#0077b5] text-white text-xs sm:text-sm font-bold hover:bg-[#006399] transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
            </div>
          </div>

          <div
            id="learn-certificate"
            className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#8b5e3c] p-6 sm:p-10 lg:p-14 text-center relative shadow-lg sm:shadow-xl"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            <div className="absolute inset-3 sm:inset-4 border border-[#c9a97d] rounded-lg sm:rounded-2xl pointer-events-none opacity-60" />
            <div className="text-[9px] sm:text-xs tracking-widest uppercase text-[#8b5e3c] mb-4 sm:mb-6 lg:mb-8 font-bold">CLVM Academie</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-1 sm:mb-2">{certTitle}</h1>
            <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8">{certSub}</p>
            <p className="text-xs sm:text-sm text-gray-600 mb-2">{t('learnPage.certIssuedTo')}</p>
            <div className="text-3xl sm:text-5xl text-[#8b5e3c] italic mb-2 sm:mb-3" style={{ fontFamily: 'Georgia, serif' }}>
              {certData.firstName || certData.lastName
                ? `${certData.firstName} ${certData.lastName}`.trim()
                : learner.name || '—'}
            </div>
            {certData.jobTitle && (
              <p className="text-sm sm:text-base text-gray-500 mt-1">{certData.jobTitle}</p>
            )}
            {certData.birthDate && (
              <p className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-8 mt-2">
                {t('learnPage.certBirthDateLabel')} {new Date(certData.birthDate).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            )}
            {!certData.birthDate && <div className="mb-6 sm:mb-8" />}
            {!certData.firstName && !certData.lastName && !learner.name && (
              <p className="text-xs text-amber-600 mb-4 -mt-4">
                <button onClick={() => go('cert-form')} className="underline font-semibold">{t('learnPage.btnEnterData')}</button>
              </p>
            )}
            <p className="text-[13px] sm:text-[15px] text-gray-700 leading-relaxed max-w-md mx-auto mb-6 sm:mb-8">
              {certText}
            </p>
            <div className="inline-block border border-[#8b5e3c] rounded-lg px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm text-[#8b5e3c] mb-6 sm:mb-8 font-semibold">
              {certScore}/{certTotal} — {certTotal > 0 ? Math.round((certScore / certTotal) * 100) : 0}%
            </div>
            <p className="text-[11px] sm:text-xs text-gray-500">{date}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8 justify-center">
            <button onClick={() => go('result', { activePart: activePart })} className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 font-medium py-2 sm:py-3">
              {t('learnPage.btnBack')}
            </button>
            {!isPartA && !legacyMode && scoreA !== null && scoreA >= PASS_A && (
              <button onClick={() => { setActivePart('A'); go('certificate', { activePart: 'A' }) }} className="text-xs sm:text-sm text-[var(--c-brand)] hover:underline font-semibold py-2 sm:py-3">
                📄 Theorie-bewijs bekijken
              </button>
            )}
            <button onClick={restart} className="text-xs sm:text-sm text-gray-500 hover:text-gray-700 font-medium py-2 sm:py-3">
              {t('learnPage.btnRestart')}
            </button>
          </div>
        </div>
      </Shell>
    )
  }

  return null
}

// ── Shell ──────────────────────────────────────────────────────────────────
function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* iOS-style navigation bar */}
      <nav className="bg-white/95 backdrop-blur-xl border-b border-gray-200/80 sticky top-0 z-50"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="grid grid-cols-[auto_1fr_auto] items-center px-2 gap-1" style={{ height: '44px' }}>
          {/* Back button — left */}
          <a href="/"
            className="justify-self-start flex items-center gap-0.5 px-2 h-full text-[var(--c-brand)] active:opacity-50 transition-opacity">
            <svg viewBox="0 0 10 17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[10px] h-[17px] shrink-0">
              <polyline points="9,1 1,8.5 9,16" />
            </svg>
            <span className="text-[17px] leading-none ml-0.5">App</span>
          </a>

          {/* Centered title */}
          <a href="/training?start=1" className="min-w-0 flex items-center justify-center gap-1.5 active:opacity-50 transition-opacity">
            <span className="text-[15px] font-semibold text-gray-900 tracking-[-0.01em] truncate" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
              🎓 CLVM Academie
            </span>
          </a>

          {/* Right — leeg, voor symmetrie */}
          <div className="justify-self-end w-16" />
        </div>
      </nav>
      <main>{children}</main>
    </div>
  )
}
