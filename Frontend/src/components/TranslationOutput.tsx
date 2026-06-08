interface TranslationOutputProps {
  text: string;
  isLoading: boolean;
  error: string;
}

export default function TranslationOutput({ text, isLoading, error }: TranslationOutputProps) {
  const hasContent = Boolean(text);

  return (
    <section
      className="min-h-36 rounded-lg bg-slate-100 px-4 py-3 text-base leading-7 text-slate-900 ring-1 ring-transparent sm:min-h-40"
      aria-live="polite"
      aria-label="Translated text"
    >
      {isLoading && (
        <div className="flex h-28 items-center justify-center gap-3 text-slate-600">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-purple-500 border-t-transparent" />
          <span>Translating...</span>
        </div>
      )}

      {!isLoading && error && <p className="text-red-600">{error}</p>}

      {!isLoading && !error && hasContent && <p className="whitespace-pre-wrap">{text}</p>}

      {!isLoading && !error && !hasContent && (
        <p className="text-slate-400">Your translated text will appear here.</p>
      )}
    </section>
  );
}
