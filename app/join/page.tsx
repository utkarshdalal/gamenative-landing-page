import { Card, CardContent } from '@/components/ui/card'
import type { Metadata } from 'next'
import { OpenApp } from './open-app'

export const metadata: Metadata = {
  title: 'Become a member - GameNative',
  description:
    'GameNative members get Optimize, AI help getting their games running, early access to releases, and more.',
}

export default function JoinPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-cyan-900">
      <div className="container mx-auto flex min-h-screen max-w-xl items-center px-4 py-8">
        <Card className="w-full border-gray-700 bg-gray-900/50 backdrop-blur-sm">
          <CardContent className="p-6 text-center md:p-8">
            <h1 className="mb-3 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent">
              Become a member
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-gray-300">
              Optimize, AI help getting your games running, early access to releases, and more.
            </p>
            <OpenApp />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
