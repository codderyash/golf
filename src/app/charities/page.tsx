import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function CharitiesPage() {
  const supabase = await createClient()
  
  const { data: charities } = await supabase
    .from('charities')
    .select('*')
    .order('name')

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Link href="/dashboard" className="text-emerald-600 hover:text-emerald-700 mb-6 inline-block font-medium">&larr; Back to Dashboard</Link>
          <h1 className="text-4xl font-bold text-zinc-900 mb-4 mt-2">Support a Cause</h1>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
            Select a charity to link to your account. Your subscription and winnings will contribute directly to their impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {charities?.map((charity) => (
            <Link key={charity.id} href={`/charities/${charity.id}`} className="block group">
              <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-48 w-full bg-zinc-200 relative">
                  {charity.image_url ? (
                    <img src={charity.image_url} alt={charity.name} className="object-cover w-full h-full" />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-800 font-bold text-xl">
                      {charity.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">{charity.name}</h3>
                  <p className="mt-2 text-sm text-zinc-600 line-clamp-3">{charity.description}</p>
                  <div className="mt-4 pt-4 border-t border-zinc-100 flex justify-between items-center text-sm">
                    <span className="text-emerald-700 font-medium group-hover:underline">View details & select &rarr;</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!charities || charities.length === 0) && (
            <div className="col-span-full py-24 text-center">
              <div className="inline-flex w-16 h-16 rounded-full bg-emerald-100 items-center justify-center text-emerald-600 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-900">No charities added yet</h3>
              <p className="mt-2 text-sm text-zinc-500">Charities will appear here once the admin adds them.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
