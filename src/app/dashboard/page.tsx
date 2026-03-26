import { createClient } from '@/lib/supabase/server'
import { PricingTable } from '@/components/pricing-table'
import Link from 'next/link'
import { ScoreManager } from '@/components/score-manager'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch User Subscription Status
  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .in('status', ['active', 'trialing'])
    .single()

  // Fetch Chosen Charity
  const { data: profile } = await supabase
    .from('users')
    .select('*, charities(*)')
    .eq('id', user.id)
    .single()

  // Fetch Scores
  const { data: scores } = await supabase
    .from('scores')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(5)

  if (!subscription) {
    return (
      <div className="py-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-zinc-200 mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-zinc-900 mb-4">Welcome, {profile?.full_name || 'Golfer'}!</h1>
          <p className="text-zinc-600 mb-8 max-w-xl mx-auto text-lg leading-relaxed">
            You currently do not have an active subscription. Subscribe to unlock the monthly draw and start contributing to your favorite charities with your golf scores.
          </p>
          <PricingTable />
        </div>
      </div>
    )
  }

  // Active User Dashboard
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Profile & Subscription Card */}
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-zinc-200">
        <h2 className="text-xl font-bold mb-6 text-zinc-900 border-b border-zinc-100 pb-3">Subscription Status</h2>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-200"></div>
          <span className="font-bold text-lg text-emerald-700 capitalize tracking-tight">{subscription.status}</span>
        </div>
        <div className="space-y-3 text-sm text-zinc-600 bg-zinc-50 p-4 rounded-2xl">
          <p className="flex justify-between items-center">
            <span>Plan Label</span>
            <span className="font-bold capitalize text-zinc-900">{subscription.plan_interval}</span>
          </p>
          <p className="flex justify-between items-center">
            <span>Next Renewal</span>
            <span className="font-medium text-zinc-900">{new Date(subscription.current_period_end).toLocaleDateString()}</span>
          </p>
        </div>
      </div>

      {/* Selected Charity Card */}
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-zinc-200 md:col-span-2">
        <div className="flex justify-between items-center mb-6 border-b border-zinc-100 pb-3">
          <h2 className="text-xl font-bold text-zinc-900">Supported Charity</h2>
          <Link href="/charities" className="text-sm font-semibold text-emerald-600 hover:text-emerald-500 transition-colors bg-emerald-50 px-3 py-1.5 rounded-full">Change Charity</Link>
        </div>
        
        {profile?.charities ? (
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-1/3 aspect-video bg-zinc-200 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
               {profile.charities.image_url ? (
                  <img src={profile.charities.image_url} alt={profile.charities.name} className="object-cover w-full h-full" />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-800 font-bold text-xl">
                    {profile.charities.name.charAt(0)}
                  </div>
                )}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-zinc-900 text-2xl mb-2">{profile.charities.name}</h3>
              <p className="text-zinc-600 mb-6 leading-relaxed line-clamp-3 md:line-clamp-none">{profile.charities.description}</p>
              
              <div className="bg-emerald-50 p-4 rounded-xl flex justify-between items-center border border-emerald-100">
                <span className="text-emerald-900 font-medium">Your Dedicated Contribution</span>
                <strong className="text-2xl text-emerald-700">{profile.contribution_percentage}%</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-zinc-50 rounded-2xl border border-dashed border-zinc-300">
            <div className="inline-flex w-16 h-16 rounded-full bg-emerald-100 items-center justify-center text-emerald-600 mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-zinc-900 mb-2">No Charity Selected</h3>
            <p className="text-sm text-zinc-500 mb-6 max-w-sm mx-auto">Link a charity to your profile to direct a percentage of your winnings automatically.</p>
            <Link href="/charities" className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold shadow-sm rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 transition transform hover:-translate-y-0.5">
              Explore Charities
            </Link>
          </div>
        )}
      </div>

      {/* Scores Summary Card */}
      <div className="bg-white rounded-3xl shadow-sm p-8 border border-zinc-200 md:col-span-3">
        <h2 className="text-xl font-bold mb-6 text-zinc-900 border-b border-zinc-100 pb-3">Score Entry Management</h2>
        <div className="max-w-2xl">
          <ScoreManager scores={scores || []} />
        </div>
      </div>
    </div>
  )
}
