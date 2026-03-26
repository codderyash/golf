import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/app/actions/auth'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch basic user profile 
  const { data: profile } = await supabase
    .from('users')
    .select('full_name, role')
    .eq('id', user.id)
    .single()

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-emerald-800 text-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex">
              <div className="flex flex-shrink-0 items-center">
                <span className="font-bold text-xl tracking-tight">GolfCharity</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link href="/dashboard" className="inline-flex items-center px-3 pt-1 text-sm font-medium hover:text-emerald-200 transition-colors">
                  Overview
                </Link>
                <Link href="/charities" className="inline-flex items-center px-3 pt-1 text-sm font-medium hover:text-emerald-200 transition-colors">
                  Charities
                </Link>
                {profile?.role === 'admin' && (
                  <Link href="/admin" className="inline-flex items-center px-3 pt-1 text-sm font-medium hover:text-emerald-200 transition-colors">
                    Admin
                  </Link>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium hidden sm:block">{profile?.full_name || user.email}</span>
              <form action={logout}>
                <button type="submit" className="text-sm font-medium text-emerald-200 hover:text-white transition-colors">
                  Log out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
