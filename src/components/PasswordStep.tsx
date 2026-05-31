import { useState } from 'react'
import PasswordField from './PasswordField'
import StepButtons from './StepButtons'

interface Props {
  password: string
  confirmPassword: string
  onChange: (password: string, confirmPassword: string) => void
  onBack: () => void
  onContinue: () => void
}

export default function PasswordStep({ password, confirmPassword, onChange, onBack, onContinue }: Props) {
  const [touched, setTouched] = useState({ pwd: false, confirm: false })

  const pwdError = touched.pwd && password.length < 6 ? 'Must be at least 6 characters' : ''
  const confirmError = touched.confirm && password !== confirmPassword ? 'Both passwords must match' : ''

  function handleContinue() {
    setTouched({ pwd: true, confirm: true })
    if (password.length >= 6 && password === confirmPassword) onContinue()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h2 className="text-xl font-bold text-navy mb-6">Create Password for your account</h2>

        <div className="space-y-5">
          <PasswordField
            label="Enter new password"
            value={password}
            onChange={v => { onChange(v, confirmPassword); setTouched(t => ({ ...t, pwd: false })) }}
            onBlur={() => setTouched(t => ({ ...t, pwd: true }))}
            placeholder="Enter new password"
            error={pwdError}
            hint="Must be at least 6 characters"
          />
          <PasswordField
            label="Confirm password"
            value={confirmPassword}
            onChange={v => { onChange(password, v); setTouched(t => ({ ...t, confirm: false })) }}
            onBlur={() => setTouched(t => ({ ...t, confirm: true }))}
            placeholder="Confirm password"
            error={confirmError}
            hint="Both passwords must match"
          />
        </div>
      </div>

      <StepButtons onBack={onBack} onContinue={handleContinue} />
    </div>
  )
}
