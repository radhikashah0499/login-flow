interface Props {
  onBack?: () => void
  backDisabled?: boolean
  onContinue: () => void
  continueDisabled?: boolean
  loading?: boolean
}

export default function StepButtons({ onBack, backDisabled, onContinue, continueDisabled, loading }: Props) {
  const isBackDisabled = backDisabled || !onBack

  return (
    <div className="flex gap-3 pt-6">
      <button
        onClick={onBack}
        disabled={isBackDisabled}
        className="flex-1 py-3 rounded-full border border-gray-300 text-navy font-medium text-sm
          hover:bg-gray-50 active:scale-95 transition-all duration-150
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:active:scale-100"
      >
        Back
      </button>
      <button
        onClick={onContinue}
        disabled={continueDisabled || loading}
        className="flex-1 py-3 rounded-full bg-primary text-white font-medium text-sm
          hover:bg-blue-700 active:scale-95 transition-all duration-150
          disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
          flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Verifying…
          </>
        ) : 'Continue'}
      </button>
    </div>
  )
}
