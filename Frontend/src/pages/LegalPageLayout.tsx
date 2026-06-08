import { useEffect, type ReactNode } from 'react';
import { APP_NAME } from '../data/appConfig';

interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export default function LegalPageLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  useEffect(() => {
    document.title = `${title} - ${APP_NAME}`;
  }, [title]);

  return (
    <main className="bg-slate-50/70 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-5 inline-flex rounded-full border border-purple-500/20 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10 px-4 py-2 text-sm font-semibold text-purple-600">
            {eyebrow}
          </div>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">{intro}</p>
          <p className="mt-4 text-sm text-slate-500">Last updated: {lastUpdated}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-bold text-slate-950">{section.title}</h2>
                <div className="space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
