'use client'
import { useState } from 'react'
import { toast } from 'sonner'
import { joinWaitlist } from '@/app/lib/google-sheets'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2 } from 'lucide-react'

interface WaitlistFormProps {
  onSuccess: (count: number) => void
}

export function WaitlistForm({ onSuccess }: WaitlistFormProps) {
  const [email, setEmail] = useState('')
  const [isPending, setIsPending] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email) return
    setIsPending(true)
    try {
      const result = await joinWaitlist(email)
      if (result.success) {
        toast.success("You're on the list!", { description: result.message, duration: 5000 })
        if (result.count != null) {
          onSuccess(result.count)
        }
        setEmail('')
      } else {
        toast.error('Something went wrong', { description: result.message, duration: 5000 })
      }
    } catch {
      toast.error('Something went wrong', { description: 'Please try again.', duration: 5000 })
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 mb-8">
      <div className="flex overflow-hidden rounded-xl bg-white/5 p-1 ring-1 ring-white/20 focus-within:ring-2 focus-within:ring-blue-500">
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby="email-error"
          className="w-full border-0 bg-transparent text-white placeholder:text-gray-400 focus:ring-0 focus:border-transparent focus-visible:border-transparent focus:outline-none active:ring-0 active:outline-none focus-visible:ring-0 focus-visible:outline-none active:border-transparent focus-visible:ring-offset-0"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="bg-black hover:bg-gray-800 text-white font-semibold px-4 rounded-xl transition-all duration-300 ease-in-out focus:outline-none w-[120px]"
        >
          {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Get Notified'}
        </Button>
      </div>
    </form>
  )
}
