export interface Language {
  code: string;
  name: string;
  nativeName: string;
  voiceLang: string;
  speakers: string;
  sample: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', voiceLang: 'en-US', speakers: '1.5B+ speakers', sample: 'Welcome' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', voiceLang: 'ur-PK', speakers: '70M+ speakers', sample: 'خوش آمدید' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', voiceLang: 'hi-IN', speakers: '550M+ speakers', sample: 'नमस्ते' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', voiceLang: 'ar-SA', speakers: '372M+ speakers', sample: 'مرحبا' },
  { code: 'fr', name: 'French', nativeName: 'Français', voiceLang: 'fr-FR', speakers: '320M+ speakers', sample: 'Bienvenue' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', voiceLang: 'es-ES', speakers: '500M+ speakers', sample: 'Bienvenido' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', voiceLang: 'de-DE', speakers: '135M+ speakers', sample: 'Willkommen' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', voiceLang: 'zh-CN', speakers: '1.1B+ speakers', sample: '欢迎' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', voiceLang: 'tr-TR', speakers: '88M+ speakers', sample: 'Hoş geldiniz' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', voiceLang: 'fa-IR', speakers: '110M+ speakers', sample: 'خوش آمدید' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', voiceLang: 'pa-IN', speakers: '33M+ speakers', sample: 'ਜੀ ਆਇਆਂ ਨੂੰ' },
];

export function getLanguageByCode(code: string): Language | undefined {
  return languages.find((language) => language.code === code);
}
