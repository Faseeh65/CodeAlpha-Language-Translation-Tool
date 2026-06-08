import LegalPageLayout from './LegalPageLayout';
import { CONTACT_EMAIL } from '../data/appConfig';

export default function CookiesPolicy() {
  return (
    <LegalPageLayout
      eyebrow="Cookies"
      title="Cookies Policy"
      intro="This page explains how Transly may use cookies or browser storage for simple app preferences."
      lastUpdated="June 8, 2026"
      sections={[
        {
          title: 'What Are Cookies',
          content: (
            <p>
              Cookies are small files stored by your browser. They are commonly used to remember
              settings or help websites work consistently between visits.
            </p>
          ),
        },
        {
          title: 'How We Use Cookies',
          content: (
            <p>
              Transly may use basic cookies to remember simple preferences or app settings. The
              app does not use cookies to intentionally collect sensitive personal information.
            </p>
          ),
        },
        {
          title: 'Local Storage',
          content: (
            <p>
              The app may use browser local storage for preferences such as selected source language,
              selected target language, theme, or basic app settings. Local storage stays in your
              browser unless you clear it.
            </p>
          ),
        },
        {
          title: 'Third-Party Services',
          content: (
            <p>
              Translation requests may be sent to a third-party translation service, such as
              MyMemory Translation API. That service may handle requests according to its own
              policies. We do not currently claim to use analytics cookies in this app.
            </p>
          ),
        },
        {
          title: 'Managing Cookies',
          content: (
            <p>
              You can control, block, or delete cookies through your browser settings. You can also
              clear local storage from your browser. Some preferences may reset if you clear this
              data.
            </p>
          ),
        },
        {
          title: 'Changes to This Cookies Policy',
          content: (
            <p>
              We may update this policy if cookies, local storage, or app features change. The
              latest version will be available on this page.
            </p>
          ),
        },
        {
          title: 'Contact Us',
          content: <p>If you have questions about this cookies policy, contact us at {CONTACT_EMAIL}.</p>,
        },
      ]}
    />
  );
}
