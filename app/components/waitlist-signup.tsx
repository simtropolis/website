'use client'
import { useState, useEffect } from 'react'
import { getWaitlistCount } from '@/app/lib/google-sheets'
import { XIcon } from './icons/x-icon'
import { InstagramIcon } from './icons/instagram-icon'
import { DiscordIcon } from './icons/discord-icon'
import { FacebookIcon } from './icons/facebook-icon'
import { LinkedInIcon } from './icons/linkedin-icon'
import { Avatar } from './avatar'
import { SocialIcon } from './social-icon'
import { WaitlistForm } from './waitlist-form'

export function WaitlistSignup() {
  const [waitlistCount, setWaitlistCount] = useState<number | null>(null)

  useEffect(() => {
    getWaitlistCount().then((count) => setWaitlistCount(count))
  }, [])

  const handleSuccess = (count: number) => {
    setWaitlistCount(count)
  }

  return (
    <div className="w-full max-w-xl mx-auto p-8 flex flex-col justify-between min-h-screen">
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-white/60 mb-3">
          Simtropolis
        </p>

        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
          Shopify for Agents.
        </h2>

        <p className="text-lg sm:text-xl mb-6 text-white/90 drop-shadow">
          Build better, more human and interactive customer experiences with agents.
        </p>

        <p className="text-sm text-white/70 mb-8 leading-relaxed">
          Simtropolis is building Shopify for Agents for businesses: agents that handle customer
          conversations and guide people to the right products and services, across web, mobile app
          and API. Currently in development.
        </p>

        <div className="w-full">
          <WaitlistForm onSuccess={handleSuccess} />
        </div>

        {waitlistCount !== null && waitlistCount > 100 && (
          <div className="flex items-center justify-center mt-6">
            <div className="flex -space-x-2 mr-4">
              <Avatar initials="JD" index={0} />
              <Avatar initials="AS" index={1} />
              <Avatar initials="MK" index={2} />
            </div>
            <p className="text-white font-semibold">{waitlistCount}+ people on the waitlist</p>
          </div>
        )}
      </div>

      <div className="pt-8 flex justify-center space-x-6">
        <SocialIcon
          href="https://x.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (formerly Twitter)"
          icon={<XIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          icon={<InstagramIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://discord.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discord"
          icon={<DiscordIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          icon={<FacebookIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          icon={<LinkedInIcon className="w-6 h-6" />}
        />
      </div>

      <footer className="pt-4 pb-2 text-center text-xs text-white/40">
        Simtropolis, Manchester, United Kingdom
      </footer>
    </div>
  )
}
