'use client';

import { selectCharity } from '@/app/actions/charities'
import { SubmitButton } from '@/components/submit-button'
import Link from 'next/link'
import { useState } from 'react'

export function CharityDetailClient({ charity, profile, searchParams }: any) {
  const [currentPercentage, setCurrentPercentage] = useState(
    profile?.selected_charity_id === charity.id ? (profile?.contribution_percentage || 10) : 10
  );
  const isSelected = profile?.selected_charity_id === charity.id;

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/charities" className="text-emerald-600 hover:text-emerald-700 mb-6 inline-block font-medium">&larr; Back to Charities</Link>
        
        <div className="bg-white rounded-3xl shadow-sm border border-zinc-200 overflow-hidden">
          <div className="h-64 sm:h-80 w-full bg-zinc-200 relative">
            {charity.image_url ? (
              <img src={charity.image_url} alt={charity.name} className="object-cover w-full h-full" />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-50 text-emerald-800 font-bold text-4xl">
                {charity.name}
              </div>
            )}
          </div>
          
          <div className="p-8 sm:p-12">
            <h1 className="text-3xl font-bold text-zinc-900 mb-4">{charity.name}</h1>
            <div className="prose text-zinc-600 mb-10 max-w-none">
              <p>{charity.description || 'No description provided.'}</p>
            </div>
            
            {searchParams?.message && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
                {searchParams.message}
              </div>
            )}
            
            <div className="bg-zinc-50 p-6 sm:p-8 rounded-2xl border border-zinc-200">
              <h2 className="text-xl font-bold text-zinc-900 mb-2">
                {isSelected ? 'You are supporting this charity' : 'Select this charity'}
              </h2>
              <p className="text-sm text-zinc-600 mb-6">
                Choose the percentage of your potential winnings to contribute. Minimum is 10%.
              </p>
              
              {!profile ? (
                <div>
                  <Link href="/login" className="inline-block px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition font-medium">
                    Log in to support
                  </Link>
                </div>
              ) : (
                <form action={selectCharity} className="max-w-md">
                  <input type="hidden" name="charityId" value={charity.id} />
                  
                  <div className="mb-8">
                    <label htmlFor="percentage" className="block text-sm font-medium text-zinc-900 mb-4">
                      Contribution Percentage
                    </label>
                    <div className="flex items-center gap-6">
                      <input
                        type="range"
                        id="percentage"
                        name="percentage"
                        min="10"
                        max="100"
                        step="5"
                        value={currentPercentage}
                        onChange={(e) => setCurrentPercentage(parseInt(e.target.value))}
                        className="w-full accent-emerald-600 h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <span className="font-bold text-3xl text-emerald-700 w-16 text-right">
                        {currentPercentage}%
                      </span>
                    </div>
                  </div>
                  
                  <SubmitButton className="w-full py-4 text-base rounded-xl bg-emerald-700 hover:bg-emerald-600 shadow-md">
                    {isSelected ? 'Update Contribution' : 'Confirm Selection'}
                  </SubmitButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
