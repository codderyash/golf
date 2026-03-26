'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createDraw(formData: FormData): Promise<void> {
  const month = parseInt(formData.get('month') as string, 10)
  const year = parseInt(formData.get('year') as string, 10)
  const type = formData.get('type') as string

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Verify Admin
  const { data: profile } = await supabase.from('users').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') {
    redirect('/dashboard')
  }

  const adminClient = await createAdminClient()
  const { count } = await adminClient.from('subscriptions').select('*', { count: 'exact', head: true }).in('status', ['active', 'trialing'])
  
  const estimatedPool = (count || 0) * 20 * 0.5

  const { error } = await supabase.from('draws').insert({
    month,
    year,
    type,
    prize_pool: estimatedPool,
    status: 'pending'
  })

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath('/admin/draws')
}
