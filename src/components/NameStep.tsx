import { useState } from 'react'
import FormInput from './FormInput'
import StepButtons from './StepButtons'

interface Props {
  firstName: string
  lastName: string
  onChange: (firstName: string, lastName: string) => void
  onBack: () => void
  onContinue: () => void
}

export default function NameStep({ firstName, lastName, onChange, onBack, onContinue }: Props) {
  const [touched, setTouched] = useState({ first: false, last: false })

  const firstError = touched.first && !firstName.trim() ? 'First name is required' : ''
  const lastError = touched.last && !lastName.trim() ? 'Last name is required' : ''

  function handleContinue() {
    setTouched({ first: true, last: true })
    if (firstName.trim() && lastName.trim()) onContinue()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h2 className="text-xl font-bold text-navy mb-6">What is your name?</h2>

        <div className="space-y-5">
          <FormInput
            label="First Name"
            value={firstName}
            onChange={v => { onChange(v, lastName); setTouched(t => ({ ...t, first: false })) }}
            onBlur={() => setTouched(t => ({ ...t, first: true }))}
            placeholder="Oliver"
            error={firstError}
          />
          <FormInput
            label="Last Name"
            value={lastName}
            onChange={v => { onChange(firstName, v); setTouched(t => ({ ...t, last: false })) }}
            onBlur={() => setTouched(t => ({ ...t, last: true }))}
            placeholder="Last Name"
            error={lastError}
          />
        </div>
      </div>

      <StepButtons onBack={onBack} onContinue={handleContinue} />
    </div>
  )
}
