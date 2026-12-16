'use client'

import { WaitlistSignup } from './components/waitlist-signup'
import { Toaster } from 'sonner'

const backgroundStyle = `
  .bg-image {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('/background.png');
    background-size: cover;
    background-position: center;
    pointer-events: none;
    z-index: 0;
  }

  .bg-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.55);
    pointer-events: none;
    z-index: 1;
  }

  .content {
    position: relative;
    z-index: 2;
  }
`

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <style jsx global>
        {backgroundStyle}
      </style>
      <div className="bg-image"></div>
      <div className="bg-overlay"></div>
      <div className="content w-full">
        <WaitlistSignup />
      </div>
      <Toaster
        toastOptions={{
          style: {
            background: 'rgb(23 23 23)',
            color: 'white',
            border: '1px solid rgb(63 63 70)',
          },
          className: 'rounded-xl',
          duration: 5000,
        }}
      />
    </main>
  )
}
