import { useState } from 'react'
import type { Step, FormData, AccountType } from './types'
import Layout from './components/Layout'
import AccountTypeStep from './components/AccountTypeStep'
import PhoneStep from './components/PhoneStep'
import OtpStep from './components/OtpStep'
import NameStep from './components/NameStep'
import PasswordStep from './components/PasswordStep'
import SuccessModal from './components/SuccessModal'

const INITIAL_FORM: FormData = {
  accountType: null,
  countryCode: '+91',
  phone: '',
  firstName: '',
  lastName: '',
  password: '',
  confirmPassword: '',
}

const PROGRESS: Partial<Record<Step, number>> = {
  phone: 33,
  otp: 33,
  name: 66,
  password: 100,
}

export default function App() {
  const [step, setStep] = useState<Step>('account-type')
  const [form, setForm] = useState<FormData>(INITIAL_FORM)

  const update = (partial: Partial<FormData>) => setForm(prev => ({ ...prev, ...partial }))

  const showProgress = step !== 'account-type' && step !== 'success'
  const progress = PROGRESS[step] ?? 0

  const renderStep = () => {
    switch (step) {
      case 'account-type':
        return (
          <AccountTypeStep
            selected={form.accountType}
            onSelect={(t: AccountType) => update({ accountType: t })}
            onContinue={() => setStep('phone')}
          />
        )
      case 'phone':
        return (
          <PhoneStep
            countryCode={form.countryCode}
            phone={form.phone}
            onChange={(cc, p) => update({ countryCode: cc, phone: p })}
            onBack={() => setStep('account-type')}
            onContinue={() => setStep('otp')}
          />
        )
      case 'otp':
        return (
          <OtpStep
            onBack={() => setStep('phone')}
            onContinue={() => setStep('name')}
          />
        )
      case 'name':
        return (
          <NameStep
            firstName={form.firstName}
            lastName={form.lastName}
            onChange={(f, l) => update({ firstName: f, lastName: l })}
            onBack={() => setStep('otp')}
            onContinue={() => setStep('password')}
          />
        )
      case 'password':
      case 'success':
        return (
          <PasswordStep
            password={form.password}
            confirmPassword={form.confirmPassword}
            onChange={(p, c) => update({ password: p, confirmPassword: c })}
            onBack={() => setStep('name')}
            onContinue={() => setStep('success')}
          />
        )
    }
  }

  return (
    <>
      <Layout showProgress={showProgress} progress={progress}>
        {renderStep()}
      </Layout>
      {step === 'success' && (
        <SuccessModal
          form={form}
          onDone={() => alert('Welcome to Dashboard!')}
        />
      )}
    </>
  )
}
