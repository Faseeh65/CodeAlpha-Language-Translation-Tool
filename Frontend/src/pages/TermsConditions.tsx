import LegalPageLayout from './LegalPageLayout';
import { CONTACT_EMAIL } from '../data/appConfig';

export default function TermsConditions() {
  return (
    <LegalPageLayout
      eyebrow="Terms"
      title="Terms and Conditions"
      intro="These terms explain how Transly should be used and what to expect from a free translator app."
      lastUpdated="June 8, 2026"
      sections={[
        {
          title: 'Acceptance of Terms',
          content: (
            <p>
              By using Transly, you agree to these terms. If you do not agree with them, please
              do not use the app.
            </p>
          ),
        },
        {
          title: 'Use of the Service',
          content: (
            <p>
              The translator is provided for educational, general, and convenience purposes. You may
              use it to translate text between supported languages, subject to these terms and normal
              responsible use.
            </p>
          ),
        },
        {
          title: 'Translation Accuracy',
          content: (
            <p>
              Translations may not always be accurate, complete, or suitable for every context. Do
              not rely on translations for legal, medical, financial, official, or safety-critical
              decisions. For important matters, ask a qualified human translator or professional.
            </p>
          ),
        },
        {
          title: 'User Responsibilities',
          content: (
            <p>
              You are responsible for the text you enter into the app. Do not submit private,
              confidential, harmful, illegal, or sensitive content. Use the translated output with
              your own judgment.
            </p>
          ),
        },
        {
          title: 'Third-Party Services',
          content: (
            <p>
              The app depends on a third-party translation API, such as MyMemory Translation API.
              Availability, speed, and accuracy may depend on that service and are not fully
              controlled by us.
            </p>
          ),
        },
        {
          title: 'Limitations of Liability',
          content: (
            <p>
              Transly is provided as a free demo-style web app. We are not responsible for
              losses, misunderstandings, or decisions made based on translated text. Use the service
              at your own discretion.
            </p>
          ),
        },
        {
          title: 'Prohibited Use',
          content: (
            <p>
              You may not use the app to submit illegal content, abuse third-party services, attempt
              to disrupt the app, or use translations to mislead, harm, harass, or impersonate
              others.
            </p>
          ),
        },
        {
          title: 'Changes to the Service',
          content: (
            <p>
              We may update, change, pause, or remove parts of the app at any time. Features may
              change as the project improves or as third-party API availability changes.
            </p>
          ),
        },
        {
          title: 'Contact Us',
          content: <p>If you have questions about these terms, contact us at {CONTACT_EMAIL}.</p>,
        },
      ]}
    />
  );
}
