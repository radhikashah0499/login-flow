import { useEffect, useState } from 'react'
import { CheckCircle, ShieldCheck } from 'lucide-react'
import type { FormData } from '../types'

interface Props {
  form: FormData
  onDone: () => void
}

export default function SuccessModal({ form, onDone }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10)
    return () => clearTimeout(t)
  }, [])

  const rows = [
    { label: 'Account Type', value: form.accountType === 'business' ? 'Business' : 'Personal' },
    { label: 'Name', value: `${form.firstName} ${form.lastName}`.trim() || 'John Doe' },
    { label: 'Mobile Number', value: form.phone || '9711677290' },
  ]

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300
        ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />

      {/* Card */}
      <div
        className={`relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center
          transition-all duration-300
          ${visible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}
      >
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center">
            <CheckCircle size={28} className="text-primary" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-navy mb-1">You're all set!</h3>
        <p className="text-sm text-gray-400 mb-5">Here's a quick summary of your account details</p>

        {/* Summary table */}
        <div className="bg-gray-50 rounded-xl px-5 py-4 text-left space-y-3 mb-5">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-gray-400">{label}</span>
              <span className="text-sm font-bold text-navy">{value}</span>
            </div>
          ))}
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-1.5 text-xs text-green-600 mb-6">
          <ShieldCheck size={14} />
          <span>Your account is secured with bank-grade security</span>
        </div>

        <button
          onClick={onDone}
          className="w-full py-3.5 rounded-full bg-primary text-white font-semibold text-sm
            hover:bg-blue-700 active:scale-95 transition-all duration-150"
        >
          Go To Dashboard
        </button>
      </div>
    </div>
  )
}
