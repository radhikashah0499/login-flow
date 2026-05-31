interface Props {
  progress: number
}

export default function ProgressBar({ progress }: Props) {
  return (
    <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
