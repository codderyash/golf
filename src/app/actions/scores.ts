'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addScore(formData: FormData) {
  const score = parseInt(formData.get('score') as string, 10)
  const date = formData.get('date') as string

  if (isNaN(score) || score < 1 || score > 45 || !date) {
    return { error: 'Invalid score or date' }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Unauthorized' }
  }

  // First, insert the new score
  const { error: insertError } = await supabase
    .from('scores')
    .insert({
      user_id: user.id,
      stableford_score: score,
      date: date
    })

  if (insertError) {
    return { error: insertError.message }
  }

  // Next, fetch all scores for user ordered by date desc
  const { data: scores } = await supabase
    .from('scores')
    .select('id')
    .eq('user_id', user.id)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  // If more than 5, delete the oldest ones
  if (scores && scores.length > 5) {
    const idsToDelete = scores.slice(5).map(s => s.id)
    await supabase
      .from('scores')
      .delete()
      .in('id', idsToDelete)
  }

  revalidatePath('/dashboard')
  return { success: true }
}
