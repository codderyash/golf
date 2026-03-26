'use client'

import { useState } from 'react'
import { addScore } from '@/app/actions/scores'
import { SubmitButton } from './submit-button'

export function ScoreManager({ scores }: { scores: any[] }) {
  const [error, setError] = useState('')

  async function handleAddScore(formData: FormData) {
    setError('')
    const result = await addScore(formData)
    if (result?.error) {
      setError(result.error)
    } else {
      const form = document.getElementById('score-form') as HTMLFormElement
      form.reset()
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200">
        <h3 className="font-semibold text-zinc-900 mb-3 text-sm">Add New Score</h3>
        {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
        <form id="score-form" action={handleAddScore} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="date" className="block text-xs font-medium text-zinc-700 mb-1">Date</label>
            <input 
              type="date" 
              name="date" 
              id="date" 
              required 
              defaultValue={new Date().toISOString().split('T')[0]}
              className="block w-full rounded-md border-0 py-1.5 px-3 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="score" className="block text-xs font-medium text-zinc-700 mb-1">Stableford Score</label>
            <input 
              type="number" 
              name="score" 
              id="score" 
              min="1" 
              max="45" 
              placeholder="1-45"
              required 
              className="block w-full rounded-md border-0 py-1.5 px-3 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm"
            />
          </div>
          <div className="w-full sm:w-auto">
            <SubmitButton className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 rounded-md shadow-sm">Add</SubmitButton>
          </div>
        </form>
      </div>

      <div>
        <h3 className="font-semibold text-zinc-900 mb-3 text-sm flex items-center justify-between">
          <span>Recent Scores</span>
          <span className="text-xs text-zinc-500 font-normal">{scores.length}/5 recorded</span>
        </h3>
        {scores.length === 0 ? (
          <p className="text-sm text-zinc-500 italic py-4 text-center bg-zinc-50 rounded-lg">No scores submitted yet.</p>
        ) : (
          <ul className="divide-y divide-zinc-100">
            {scores.map((score, idx) => (
              <li key={score.id} className="py-3 flex justify-between items-center bg-white px-2 mt-1 rounded-md">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center bg-emerald-100 text-emerald-700 w-6 h-6 rounded-full text-xs font-bold shadow-sm">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-zinc-600 font-medium">{new Date(score.date).toLocaleDateString()}</span>
                </div>
                <span className="font-bold text-zinc-900">{score.stableford_score} <span className="text-xs font-normal text-zinc-500">pts</span></span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
