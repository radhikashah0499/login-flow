import { useRef, useState } from 'react'
import type { KeyboardEvent, ClipboardEvent } from 'react'
import StepButtons from './StepButtons'

interface Props {
  onBack: () => void
  onContinue: () => void
}

const VALID_OTP = '1234'
const LENGTH = 4
const emptyDigits = () => Array<string>(LENGTH).fill('')

export default function OtpStep({ onBack, onContinue }: Props) {
  const [digits, setDigits] = useState<string[]>(emptyDigits)
  const [error, setError] = useState('')
  const [resent, setResent] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  function updateDigit(index: number, value: string) {
    const d = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = d
    setDigits(next)
    setError('')
    if (d && index < LENGTH - 1) inputs.current[index + 1]?.focus()
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, LENGTH)
    if (!pasted) return
    const next = emptyDigits()
    pasted.split('').forEach((ch, i) => { next[i] = ch })
    setDigits(next)
    inputs.current[Math.min(pasted.length, LENGTH - 1)]?.focus()
  }

  async function handleContinue() {
    const otp = digits.join('')
    if (otp.length < LENGTH) { setError('Please enter all 4 digits'); return }
    if (otp !== VALID_OTP) {
      setError('Incorrect OTP. Please try again.')
      setDigits(emptyDigits())
      inputs.current[0]?.focus()
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    onContinue()
  }

  function handleResend() {
    setDigits(emptyDigits())
    setError('')
    setResent(true)
    inputs.current[0]?.focus()
    setTimeout(() => setResent(false), 3000)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h2 className="text-xl font-bold text-navy mb-6">OTP Verification</h2>
        <p className="text-sm text-gray-500 mb-5">An OTP has been sent to your mobile number</p>

        <div className="flex gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={el => { inputs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={e => updateDigit(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              onPaste={handlePaste}
              onFocus={e => e.target.select()}
              className={`w-14 h-14 text-center text-xl font-semibold text-navy border-2 rounded-xl
                focus:outline-none transition-all duration-150 focus:border-primary hover:border-gray-300
                ${error ? 'border-red-400 bg-red-50' : d ? 'border-primary bg-white' : 'border-gray-200 bg-white'}`}
            />
          ))}
        </div>

        {error && <p className="text-xs text-red-500 mt-3">{error}</p>}

        <p className="mt-4 text-sm text-gray-500">
          Did not receive OTP?{' '}
          <button
            onClick={handleResend}
            className="text-primary font-semibold hover:underline focus:outline-none"
          >
            {resent ? 'Sent!' : 'Resend OTP'}
          </button>
        </p>
      </div>

      <StepButtons onBack={onBack} onContinue={handleContinue} loading={loading} />
    </div>
  )
}
