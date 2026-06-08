import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import ActionButton from './components/ActionButton';
import LanguageSelector from './components/LanguageSelector';
import TextInput from './components/TextInput';
import TranslationOutput from './components/TranslationOutput';
import { APP_NAME, MAX_TRANSLATION_CHARACTERS } from './data/appConfig';
import { getLanguageByCode, languages } from './data/languages';
import { translateText } from './services/translationService';

const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const CookiesPolicy = lazy(() => import('./pages/CookiesPolicy'));

type ToastType = 'success' | 'warning' | 'error';

interface Toast {
  message: string;
  type: ToastType;
}

const featureItems = [
  { label: 'Real translation', tone: 'bg-green-500' },
  { label: '11 languages', tone: 'bg-blue-500' },
  { label: 'Voice playback', tone: 'bg-purple-500' },
];

const floatingCards = [
  { language: 'English', sample: 'Hello, World!', color: 'text-blue-500', position: 'left-8 top-16 float-one' },
  { language: 'Urdu', sample: 'Hello, World!', color: 'text-purple-500', position: 'right-4 top-36 float-two' },
  { language: 'Hindi', sample: 'Namaste duniya!', color: 'text-cyan-500', position: 'left-14 bottom-32 float-three' },
  { language: 'Arabic', sample: 'Marhaban bilalam!', color: 'text-emerald-500', position: 'right-16 bottom-16 float-four' },
];

const useCases = [
  {
    title: 'Students',
    text: 'Access educational content in your native language. Translate study materials, research papers, and communicate with peers across language barriers.',
    icon: 'student',
    tone: 'blue',
  },
  {
    title: 'Travelers',
    text: 'Navigate confidently with instant translation of signs, menus, and conversations. Communicate with locals effortlessly wherever you go.',
    icon: 'traveler',
    tone: 'purple',
  },
  {
    title: 'Government Services',
    text: 'Make public services accessible to everyone. Help citizens understand forms, notices, and communicate with government offices in their language.',
    icon: 'government',
    tone: 'cyan',
  },
  {
    title: 'Rural Communication',
    text: 'Bridge the digital divide with text and voice translation. Empower rural communities to access information and services in their mother tongue.',
    icon: 'rural',
    tone: 'green',
  },
] as const;

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/privacy-policy"
          element={
            <PageShell>
              <Suspense fallback={<PageLoader />}>
                <PrivacyPolicy />
              </Suspense>
            </PageShell>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <PageShell>
              <Suspense fallback={<PageLoader />}>
                <TermsConditions />
              </Suspense>
            </PageShell>
          }
        />
        <Route
          path="/cookies-policy"
          element={
            <PageShell>
              <Suspense fallback={<PageLoader />}>
                <CookiesPolicy />
              </Suspense>
            </PageShell>
          }
        />
        <Route
          path="*"
          element={
            <PageShell>
              <NotFoundPage />
            </PageShell>
          }
        />
      </Routes>
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

function PageLoader() {
  return (
    <main className="bg-slate-50/70 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-10 text-slate-600 shadow-soft">
        <span className="mr-3 h-4 w-4 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
        Loading page...
      </div>
    </main>
  );
}

function HomePage() {
  useDocumentTitle(`${APP_NAME} - AI Translator Web App`);

  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('ur');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<Toast | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sourceLanguage = useMemo(() => getLanguageByCode(sourceLang), [sourceLang]);
  const targetLanguage = useMemo(() => getLanguageByCode(targetLang), [targetLang]);
  const isSameLanguage = sourceLang === targetLang;
  const trimmedInput = inputText.trim();
  const inputTooLong = inputText.length > MAX_TRANSLATION_CHARACTERS;
  const canTranslate = trimmedInput.length > 0 && !isLoading && !inputTooLong;

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const handleTranslate = async () => {
    if (isLoading) {
      return;
    }

    if (!trimmedInput) {
      setError('Please enter text to translate.');
      return;
    }

    if (inputTooLong) {
      setError(`Please keep translations under ${MAX_TRANSLATION_CHARACTERS.toLocaleString()} characters.`);
      showToast('Text is too long to translate in one request.', 'warning');
      return;
    }

    if (isSameLanguage) {
      setError('Source and target languages must be different.');
      showToast('Please choose two different languages.', 'warning');
      return;
    }

    setIsLoading(true);
    setError('');
    setTranslatedText('');
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    try {
      const result = await translateText(trimmedInput, sourceLang, targetLang, abortControllerRef.current.signal);
      setTranslatedText(result);
    } catch {
      setError('Translation failed. Please try again.');
      showToast('Translation failed. Please try again.', 'error');
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText || inputText);
    setTranslatedText(inputText && translatedText ? inputText : '');
    setError('');
  };

  const handleClear = () => {
    abortControllerRef.current?.abort();
    setInputText('');
    setTranslatedText('');
    setError('');
    window.speechSynthesis?.cancel();
  };

  const handleCopy = async () => {
    if (!translatedText) {
      return;
    }

    try {
      await navigator.clipboard.writeText(translatedText);
      showToast('Translated text copied.');
    } catch {
      showToast('Copy failed. Please try again.', 'error');
    }
  };

  const handleSpeak = () => {
    if (!translatedText) {
      return;
    }

    if (!('speechSynthesis' in window)) {
      showToast('Text-to-speech is not supported in this browser.', 'warning');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = targetLanguage?.voiceLang || targetLang;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <SiteHeader />

      <main>
        <section className="overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 px-4 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
                  </span>
                  <span className="text-sm text-slate-700">Powered by AI</span>
                </div>

                <h1 className="mb-6 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                  Break Language{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    Barriers Instantly
                  </span>
                </h1>

                <p className="mb-8 max-w-xl text-lg leading-8 text-slate-600">
                  Translate text between local languages and English in real time. Built for students,
                  travelers, and professionals who need quick, readable translations.
                </p>

                <section
                  id="translator"
                  className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft backdrop-blur-sm sm:p-6"
                  aria-labelledby="translator-title"
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h2 id="translator-title" className="text-xl font-semibold text-slate-950">
                        Local Language Translator
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {sourceLanguage?.name} to {targetLanguage?.name}
                      </p>
                    </div>
                    <ActionButton
                      aria-label="Clear translator"
                      onClick={handleClear}
                      variant="ghost"
                      className="px-3"
                    >
                      <IconX />
                      <span className="hidden sm:inline">Clear</span>
                    </ActionButton>
                  </div>

                  <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                    <LanguageSelector
                      id="source-language"
                      label="From"
                      value={sourceLang}
                      onChange={setSourceLang}
                    />

                    <ActionButton
                      aria-label="Swap source and target languages"
                      onClick={handleSwapLanguages}
                      variant="soft"
                      className="h-12 px-3 sm:mb-0"
                    >
                      <IconSwap />
                    </ActionButton>

                    <LanguageSelector
                      id="target-language"
                      label="To"
                      value={targetLang}
                      onChange={setTargetLang}
                    />
                  </div>

                  {isSameLanguage && (
                    <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700">
                      Source and target languages must be different.
                    </p>
                  )}

                  <div className="grid gap-4 xl:grid-cols-2">
                    <div>
                      <TextInput
                        value={inputText}
                        onChange={setInputText}
                        disabled={isLoading}
                        describedBy="translation-character-count"
                      />
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex gap-2">
                          <span className="rounded-lg bg-blue-500/10 p-2 text-blue-600" aria-hidden="true">
                            <IconMic />
                          </span>
                          <span className="rounded-lg bg-purple-500/10 p-2 text-purple-600" aria-hidden="true">
                            <IconType />
                          </span>
                        </div>
                        <span
                          id="translation-character-count"
                          className={`text-xs ${inputTooLong ? 'font-semibold text-red-600' : 'text-slate-400'}`}
                        >
                          {inputText.length}/{MAX_TRANSLATION_CHARACTERS.toLocaleString()} characters
                        </span>
                      </div>
                      {inputTooLong && (
                        <p className="mt-2 text-sm font-medium text-red-600" aria-live="polite">
                          Please shorten your text before translating.
                        </p>
                      )}
                    </div>

                    <div>
                      <TranslationOutput text={translatedText} isLoading={isLoading} error={error} />
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex gap-2">
                          <ActionButton
                            aria-label="Copy translated text"
                            onClick={handleCopy}
                            disabled={!translatedText}
                            variant="soft"
                            className="px-3"
                          >
                            <IconCopy />
                            <span className="hidden sm:inline">Copy</span>
                          </ActionButton>
                          <ActionButton
                            aria-label="Speak translated text"
                            onClick={handleSpeak}
                            disabled={!translatedText}
                            variant="soft"
                            className="px-3"
                          >
                            <IconVolume />
                            <span className="hidden sm:inline">Listen</span>
                          </ActionButton>
                        </div>

                        <ActionButton
                          onClick={handleTranslate}
                          disabled={!canTranslate || isSameLanguage}
                          variant="primary"
                          className="min-w-32"
                        >
                          {isLoading ? 'Translating...' : 'Translate'}
                          {!isLoading && <IconArrow />}
                        </ActionButton>
                      </div>
                    </div>
                  </div>
                </section>

                <div className="flex flex-wrap gap-4 text-sm text-slate-500" id="features">
                  {featureItems.map((item) => (
                    <div className="flex items-center gap-2" key={item.label}>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100">
                        <span className={`h-2 w-2 rounded-full ${item.tone}`} />
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative hidden h-[500px] lg:block" aria-hidden="true">
                <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/30 to-transparent blur-3xl" />
                <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-gradient-to-tr from-purple-500/30 to-transparent blur-3xl" />
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-500/30 to-transparent blur-3xl" />

                {floatingCards.map((card) => (
                  <div
                    key={card.language}
                    className={`absolute rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-soft backdrop-blur-sm ${card.position}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={card.color}>
                        <IconLanguages />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{card.language}</div>
                        <div className="text-xs text-slate-500">{card.sample}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <UseCasesSection />
        <LanguageSupportSection />
      </main>

      <Footer />

      {toast && (
        <div
          className={`fixed bottom-6 right-4 z-50 rounded-2xl border px-5 py-3 text-sm font-semibold shadow-soft sm:right-6 ${
            toast.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-700'
              : toast.type === 'warning'
                ? 'border-amber-200 bg-amber-50 text-amber-700'
                : 'border-red-200 bg-red-50 text-red-700'
          }`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      {children}
      <Footer />
    </div>
  );
}

function NotFoundPage() {
  useDocumentTitle(`Page Not Found - ${APP_NAME}`);

  return (
    <main className="bg-slate-50/70 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-soft">
        <div className="mb-5 inline-flex rounded-full border border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 px-4 py-2 text-sm font-semibold text-purple-600">
          404
        </div>
        <h1 className="mb-4 text-3xl font-bold text-slate-950">Page not found</h1>
        <p className="mb-6 text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        >
          Back to translator
        </Link>
      </section>
    </main>
  );
}

function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center" aria-label={`${APP_NAME} home`}>
          <img
            src="/logo.png"
            alt=""
            className="h-12 w-auto max-w-[150px] object-contain sm:h-14 sm:max-w-[180px]"
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex" aria-label="Primary">
          <a className="transition hover:text-slate-950" href="/#translator">
            Translator
          </a>
          <a className="transition hover:text-slate-950" href="/#use-cases">
            Use Cases
          </a>
          <a className="transition hover:text-slate-950" href="/#languages">
            Languages
          </a>
        </nav>
      </div>
    </header>
  );
}

function UseCasesSection() {
  return (
    <section id="use-cases" className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 px-4 py-2 text-sm font-semibold text-purple-600">
            Use Cases
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Built for{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Everyone
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">
            From classrooms to countryside, our platform serves diverse translation needs across
            students, travelers, public services, and local communities.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-2">
          {useCases.map((useCase) => (
            <UseCaseCard key={useCase.title} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLanguages = languages.slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <Link to="/" className="mb-4 inline-flex items-center" aria-label={`${APP_NAME} home`}>
              <img
                src="/logo.png"
                alt=""
                className="h-14 w-auto max-w-[190px] object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-7 text-slate-600">
              A polished local language translator for fast, accessible communication across
              regional and global languages.
            </p>
          </div>

          <FooterLinkGroup
            title="Explore"
            links={[
              { label: 'Translator', href: '/#translator' },
              { label: 'Use Cases', href: '/#use-cases' },
              { label: 'Languages', href: '/#languages' },
            ]}
          />

          <FooterLinkGroup
            title="Languages"
            links={footerLanguages.map((language) => ({
              label: language.name,
              href: '/#languages',
            }))}
          />

        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {APP_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link className="transition hover:text-slate-950" to="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="transition hover:text-slate-950" to="/terms-and-conditions">
              Terms and Conditions
            </Link>
            <Link className="transition hover:text-slate-950" to="/cookies-policy">
              Cookies Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-slate-500">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a className="text-sm font-medium text-slate-600 transition hover:text-slate-950" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function UseCaseCard({ useCase }: { useCase: (typeof useCases)[number] }) {
  const toneClasses = {
    blue: {
      border: 'border-blue-200',
      iconBg: 'bg-blue-50',
      iconText: 'text-blue-600',
    },
    purple: {
      border: 'border-purple-200',
      iconBg: 'bg-purple-50',
      iconText: 'text-purple-600',
    },
    cyan: {
      border: 'border-cyan-200',
      iconBg: 'bg-cyan-50',
      iconText: 'text-cyan-600',
    },
    green: {
      border: 'border-emerald-200',
      iconBg: 'bg-emerald-50',
      iconText: 'text-emerald-600',
    },
  }[useCase.tone];

  return (
    <article
      className={`rounded-2xl border bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-soft sm:p-6 ${toneClasses.border}`}
    >
      <div className="flex gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${toneClasses.iconBg} ${toneClasses.iconText}`}
        >
          <UseCaseIcon name={useCase.icon} />
        </div>
        <div>
          <h3 className="mb-2 text-lg font-bold text-slate-950">{useCase.title}</h3>
          <p className="text-sm leading-7 text-slate-600">{useCase.text}</p>
        </div>
      </div>
    </article>
  );
}

function LanguageSupportSection() {
  return (
    <section id="languages" className="border-t border-slate-200 bg-slate-50/70 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex rounded-full border border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 px-4 py-2 text-sm font-semibold text-purple-600">
            Languages Supported
          </div>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Connect Across{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
              {languages.length} Languages
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">
            Our web app supports the full set of languages available in the translator, from local
            South Asian languages to widely used global languages.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {languages.map((language) => (
            <SupportedLanguageCard key={language.code} language={language} />
          ))}
        </div>

        <WelcomePanel />
      </div>
    </section>
  );
}

function SupportedLanguageCard({ language }: { language: (typeof languages)[number] }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-purple-500/20">
          {language.nativeName.slice(0, 1)}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-slate-950">{language.name}</h3>
          <p className="truncate text-sm text-slate-500">{language.nativeName}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <IconSmallGlobe />
        <span>{language.speakers}</span>
      </div>
    </article>
  );
}

function WelcomePanel() {
  const featuredSamples = languages.filter((language) =>
    ['hi', 'ur', 'ar', 'zh', 'tr', 'pa'].includes(language.code),
  );

  return (
    <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-soft sm:p-8">
      <h3 className="mb-2 text-xl font-bold text-slate-950">One Message, Many Languages</h3>
      <p className="mb-8 text-sm text-slate-500">"Welcome" in different supported languages</p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featuredSamples.map((language) => (
          <div key={language.code}>
            <div className="mb-2 text-2xl font-semibold text-slate-950">{language.sample}</div>
            <div className="text-sm text-slate-500">{language.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UseCaseIcon({ name }: { name: (typeof useCases)[number]['icon'] }) {
  if (name === 'student') {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0Z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    );
  }

  if (name === 'traveler') {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z" />
      </svg>
    );
  }

  if (name === 'government') {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
        <path d="M6 12H4a2 2 0 0 0-2 2v8h20V11a2 2 0 0 0-2-2h-2" />
        <path d="M10 6h4" />
        <path d="M10 10h4" />
        <path d="M10 14h4" />
        <path d="M10 18h4" />
      </svg>
    );
  }

  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function IconSmallGlobe() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function IconLanguages() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}

function IconSwap() {
  return (
    <svg className="h-5 w-5 rotate-90 sm:rotate-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 7h11l-4-4" />
      <path d="M17 17H6l4 4" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function IconX() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function IconCopy() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function IconVolume() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function IconMic() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <path d="M12 19v3" />
    </svg>
  );
}

function IconType() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 7V4h16v3" />
      <path d="M9 20h6" />
      <path d="M12 4v16" />
    </svg>
  );
}

export default App;

