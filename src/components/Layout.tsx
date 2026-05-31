import type { ReactNode } from 'react'
import Illustration from './Illustration'
import ProgressBar from './ProgressBar'

interface Props {
  children: ReactNode
  showProgress: boolean
  progress: number
}

export default function Layout({ children, showProgress, progress }: Props) {
  return (
    <div className="flex min-h-screen bg-[#EEF1F7]">
      {/* Left panel — sits on the same gray background */}
      <div className="hidden md:flex md:w-5/12 flex-col p-10 pb-0">
        <div>
          <p className="text-sm text-gray-500 mb-1">Let's get started</p>
          <h1 className="text-3xl font-bold text-navy leading-tight">Create your account</h1>
          <p className="text-sm text-gray-400 mt-2">Follow the steps to create your account</p>
        </div>
        <div className="flex-1 flex items-end justify-center mt-6">
          <Illustration />
        </div>
      </div>

      {/* Right area — gray gap above, then white card */}
      <div className="flex-1 flex flex-col pt-8 pb-8 pr-8">
        <div className="flex-1 bg-white rounded-l-2xl rounded-r-2xl  flex flex-col overflow-hidden">
          {showProgress && (
            <div className="px-10 pt-4">
              <ProgressBar progress={progress} />
            </div>
          )}
          <div className="flex-1 flex flex-col px-10 py-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
