interface Props {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  error?: string
  required?: boolean
  type?: string
}

export default function FormInput({ label, value, onChange, onBlur, placeholder, error, required, type = 'text' }: Props) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`w-full px-4 py-3.5 border-2 rounded-xl text-sm text-navy placeholder-gray-300
          focus:outline-none transition-colors duration-150
          ${error ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-primary'}`}
      />
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  )
}
