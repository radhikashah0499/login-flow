import { User, Briefcase, CheckCircle } from 'lucide-react'
import type { AccountType } from '../types'
import StepButtons from './StepButtons'

interface Props {
  selected: AccountType | null
  onSelect: (type: AccountType) => void
  onContinue: () => void
}

const options: { type: AccountType; label: string; Icon: typeof User }[] = [
  { type: 'personal', label: 'Personal', Icon: User },
  { type: 'business', label: 'Business', Icon: Briefcase },
]

export default function AccountTypeStep({ selected, onSelect, onContinue }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-navy mb-6 leading-snug">
          To join us tell us{' '}
          <span className="font-bold">what type of account</span> you are opening
        </h2>

        <div className="space-y-3">
          {options.map(({ type, label, Icon }) => {
            const isSelected = selected === type
            return (
              <button
                key={type}
                onClick={() => onSelect(type)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border-2 transition-all duration-150 cursor-pointer
                  ${isSelected
                    ? 'border-primary bg-white shadow-sm'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className={isSelected ? 'text-primary' : 'text-gray-400'} />
                  <span className={`font-semibold text-sm ${isSelected ? 'text-primary' : 'text-navy'}`}>
                    {label}
                  </span>
                </div>
                {isSelected && <CheckCircle size={22} className="text-primary fill-primary text-white" />}
              </button>
            )
          })}
        </div>
      </div>

      <StepButtons backDisabled onContinue={onContinue} continueDisabled={!selected} />
    </div>
  )
}
