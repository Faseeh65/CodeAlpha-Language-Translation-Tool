import LegalPageLayout from './LegalPageLayout';
import { CONTACT_EMAIL } from '../data/appConfig';

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      eyebrow="Privacy"
      title="Privacy Policy"
      intro="This policy explains what happens when you use Transly to translate text. It is written for a simple free translator app and avoids unnecessary legal language."
      lastUpdated="June 8, 2026"
      sections={[
        {
          title: 'Introduction',
          content: (
            <p>
              Transly is a free translator web app. You can enter text, choose languages, and
              request a translation. This policy explains what information may be involved when the
              app is used.
            </p>
          ),
        },
        {
          title: 'Information We Collect',
          content: (
            <p>
              The app does not ask you to create an account and does not intentionally collect
              sensitive personal information. Basic technical information may be handled by your
              browser and by the third-party translation service when a translation request is made.
            </p>
          ),
        },
        {
          title: 'Text Submitted for Translation',
          content: (
            <p>
              Text you enter into the translator may be sent to a third-party translation API so the
              translated result can be generated. Please avoid entering private, confidential,
              financial, medical, legal, or otherwise sensitive information into the translator.
            </p>
          ),
        },
        {
          title: 'How We Use Information',
          content: (
            <p>
              Text submitted in the app is used to provide the translation result requested by you.
              We do not sell user data. We may use basic preferences, such as selected languages, to
              make the app easier to use.
            </p>
          ),
        },
        {
          title: 'Third-Party Translation API',
          content: (
            <p>
              Transly uses a third-party translation service such as the MyMemory Translation
              API. Translation requests may be processed by that service according to its own terms
              and privacy practices. We do not fully control how third-party services process
              requests.
            </p>
          ),
        },
        {
          title: 'Cookies and Local Storage',
          content: (
            <p>
              The app may use basic cookies or browser local storage to remember simple preferences,
              such as selected source language, selected target language, theme, or app settings.
              These tools are not intended to collect sensitive personal information.
            </p>
          ),
        },
        {
          title: 'Data Security',
          content: (
            <p>
              We aim to keep the app simple and responsible, but no website or online service can
              guarantee complete security. You should use the translator with care and avoid
              submitting information that should remain private.
            </p>
          ),
        },
        {
          title: 'Children’s Privacy',
          content: (
            <p>
              This app is suitable for general educational use, but it is not designed to knowingly
              collect information from children. Younger users should use the app with guidance from
              a parent, guardian, or teacher.
            </p>
          ),
        },
        {
          title: 'Changes to This Policy',
          content: (
            <p>
              We may update this policy if the app changes or if new features are added. The latest
              version will be shown on this page with an updated date.
            </p>
          ),
        },
        {
          title: 'Contact Us',
          content: <p>If you have questions about this policy, contact us at {CONTACT_EMAIL}.</p>,
        },
      ]}
    />
  );
}
