const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ?? ''

export interface WaitlistResponse {
  success: boolean
  message: string
  count?: number
}

export async function joinWaitlist(email: string): Promise<WaitlistResponse> {
  if (!SCRIPT_URL) {
    return { success: false, message: 'Waitlist is not configured.' }
  }
  const params = new URLSearchParams({ action: 'join', email })
  const res = await fetch(`${SCRIPT_URL}?${params}`, { method: 'GET' })
  if (!res.ok) {
    return { success: false, message: 'Network error. Please try again.' }
  }
  return res.json() as Promise<WaitlistResponse>
}

export async function getWaitlistCount(): Promise<number> {
  if (!SCRIPT_URL) return 0
  const params = new URLSearchParams({ action: 'count' })
  const res = await fetch(`${SCRIPT_URL}?${params}`, { method: 'GET' })
  if (!res.ok) return 0
  const data = (await res.json()) as { count: number }
  return data.count ?? 0
}
