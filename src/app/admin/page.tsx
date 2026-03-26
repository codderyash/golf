import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch some stats
  const { count: usersCount } = await supabase.from('users').select('*', { count: 'exact', head: true })
  const { count: activeSubs } = await supabase.from('subscriptions').select('*', { count: 'exact', head: true }).in('status', ['active', 'trialing'])
  const { count: drawsCount } = await supabase.from('draws').select('*', { count: 'exact', head: true })

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-8">System Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 mb-1">Total Users</h3>
          <p className="text-3xl font-bold text-slate-900">{usersCount || 0}</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 mb-1">Active Subscriptions</h3>
          <p className="text-3xl font-bold text-emerald-600">{activeSubs || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-medium text-slate-500 mb-1">Total Draws</h3>
          <p className="text-3xl font-bold text-indigo-600">{drawsCount || 0}</p>
        </div>
      </div>
      
      <div className="mt-12 bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="space-x-4">
          <Link href="/admin/draws" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700">Manage Draws</Link>
          <Link href="/admin/charities" className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200">Manage Charities</Link>
        </div>
      </div>
    </div>
  )
}
