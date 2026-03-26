import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') {
    redirect('/dashboard?message=Unauthorized. Admin access required.')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-white tracking-tight">Admin Portal</h1>
        </div>
        <nav className="mt-6 flex-1">
          <Link href="/admin" className="block px-6 py-3 hover:bg-slate-800 hover:text-white transition-colors">
            Overview
          </Link>
          <Link href="/admin/draws" className="block px-6 py-3 hover:bg-slate-800 hover:text-white transition-colors">
            Draw Management
          </Link>
          <Link href="/admin/charities" className="block px-6 py-3 hover:bg-slate-800 hover:text-white transition-colors">
            Charities
          </Link>
          <Link href="/admin/winners" className="block px-6 py-3 hover:bg-slate-800 hover:text-white transition-colors">
            Winner Verification
          </Link>
        </nav>
        <div className="p-6 border-t border-slate-800">
          <Link href="/dashboard" className="text-sm hover:text-white flex items-center gap-2">
            <span>&larr;</span> Back to App
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
