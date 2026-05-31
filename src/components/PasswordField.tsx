import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface Props {
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  error?: string
  hint?: string
}

export default function PasswordField({ label, value, onChange, onBlur, placeholder, error, hint }: Props) {
  const [show, setShow] = useState(false)

  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`w-full px-4 py-3.5 pr-11 border-2 rounded-xl text-sm text-navy placeholder-gray-300
            focus:outline-none transition-colors duration-150
            ${error ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-primary'}`}
        />
        <button
          type="button"
          onClick={() => setShow(v => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
          tabIndex={-1}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {(error || hint) && (
        <p className={`text-xs mt-1.5 ${error ? 'text-red-500' : 'text-gray-400'}`}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
