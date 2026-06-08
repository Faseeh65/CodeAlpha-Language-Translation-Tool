import { languages } from '../data/languages';

interface LanguageSelectorProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export default function LanguageSelector({ id, label, value, onChange }: LanguageSelectorProps) {
  return (
    <label className="flex-1" htmlFor={id}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border-0 bg-slate-100 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:bg-white focus:ring-2 focus:ring-purple-500"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.nativeName} ({language.name})
          </option>
        ))}
      </select>
    </label>
  );
}
