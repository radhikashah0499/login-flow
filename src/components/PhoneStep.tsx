import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import StepButtons from './StepButtons'

interface Props {
  countryCode: string
  phone: string
  onChange: (countryCode: string, phone: string) => void
  onBack: () => void
  onContinue: () => void
}

const COUNTRIES = [
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
]

export default function PhoneStep({ countryCode, phone, onChange, onBack, onContinue }: Props) {
  const [open, setOpen] = useState(false)
  const [touched, setTouched] = useState(false)

  const selected = COUNTRIES.find(c => c.code === countryCode) ?? COUNTRIES[0]
  const isValid = phone.replace(/\D/g, '').length >= 7
  const showError = touched && !isValid

  function handleContinue() {
    setTouched(true)
    if (isValid) onContinue()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h2 className="text-xl font-bold text-navy mb-6">OTP Verification</h2>

        <div>
          <label className="block text-sm text-gray-400 mb-1.5">
            Mobile Number<span className="text-red-500 ml-0.5">*</span>
          </label>
          <div className="flex gap-2">
            {/* Country selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(o => !o)}
                className="flex items-center gap-1.5 px-3 py-3.5 border-2 border-gray-200 rounded-xl
                  hover:border-primary focus:outline-none focus:border-primary transition-colors duration-150
                  bg-white text-sm font-medium text-navy min-w-[80px]"
              >
                <span>{selected.flag}</span>
                <span>{selected.code}</span>
                <ChevronDown size={14} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>
              {open && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 w-44 py-1">
                  {COUNTRIES.map(c => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => { onChange(c.code, phone); setOpen(false) }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-gray-50 text-navy transition-colors"
                    >
                      <span>{c.flag}</span>
                      <span>{c.name}</span>
                      <span className="ml-auto text-gray-400">{c.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Phone number input */}
            <input
              type="tel"
              value={phone}
              onChange={e => { onChange(countryCode, e.target.value); setTouched(false) }}
              onBlur={() => setTouched(true)}
              placeholder="Enter mobile number"
              className={`flex-1 px-4 py-3.5 border-2 rounded-xl text-sm text-navy placeholder-gray-300
                focus:outline-none transition-colors duration-150
                ${showError ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-primary'}`}
            />
          </div>
          {showError && <p className="text-xs text-red-500 mt-1.5">Please enter a valid mobile number</p>}
        </div>
      </div>

      <StepButtons onBack={onBack} onContinue={handleContinue} />
    </div>
  )
}
