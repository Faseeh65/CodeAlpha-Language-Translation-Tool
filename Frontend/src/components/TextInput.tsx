interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  describedBy?: string;
}

export default function TextInput({ value, onChange, disabled = false, describedBy }: TextInputProps) {
  return (
    <label className="block" htmlFor="source-text">
      <span className="sr-only">Text to translate</span>
      <textarea
        id="source-text"
        value={value}
        disabled={disabled}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type, speak, or paste text to translate..."
        className="h-36 w-full resize-none rounded-lg border-0 bg-slate-100 px-4 py-3 text-base leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-purple-500 sm:h-40"
      />
    </label>
  );
}
