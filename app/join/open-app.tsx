'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const MISSING_PARAM = 'app'
const MISSING_VALUE = 'missing'
const FALLBACK_URL = `https://gamenative.app/join/?${MISSING_PARAM}=${MISSING_VALUE}`
// Opens the plans in the app; a browser that finds no app for it loads the fallback instead.
const APP_URL = `intent://membership#Intent;scheme=gamenative;S.browser_fallback_url=${encodeURIComponent(FALLBACK_URL)};end`

type View = 'pending' | 'android' | 'missing' | 'other'

const isAndroid = () => /android/i.test(navigator.userAgent)

export function OpenApp() {
  const [view, setView] = useState<View>('pending')
  const [android, setAndroid] = useState(false)

  useEffect(() => {
    const missing = new URLSearchParams(window.location.search).get(MISSING_PARAM) === MISSING_VALUE
    setAndroid(isAndroid())
    if (missing) {
      setView('missing')
    } else if (isAndroid()) {
      setView('android')
      window.location.href = APP_URL
    } else {
      setView('other')
    }
  }, [])

  if (view === 'pending') return null

  return (
    <div className="space-y-6">
      {view === 'missing' && (
        <p className="text-gray-300">
          GameNative did not open. Install or update the app, then try again.
        </p>
      )}

      {android && (
        <Button
          asChild
          size="lg"
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 text-lg font-semibold text-white hover:from-purple-400 hover:to-cyan-400"
        >
          <a href={APP_URL}>Open GameNative</a>
        </Button>
      )}

      {view === 'other' && (
        <p className="text-gray-300">
          Membership is bought in the GameNative app. Open this page on your Android device.
        </p>
      )}

      <p className="text-sm leading-relaxed text-gray-400">
        In the app, open the menu and choose Become a member. On older versions it is at the bottom
        of Settings.
      </p>

      {view !== 'android' && (
        <Button
          asChild
          size="lg"
          variant="outline"
          className="w-full border-gray-600 bg-transparent text-gray-100 hover:bg-white/10 hover:text-white"
        >
          <Link href="/">Get GameNative</Link>
        </Button>
      )}
    </div>
  )
}
