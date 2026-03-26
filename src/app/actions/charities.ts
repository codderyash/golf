'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function selectCharity(formData: FormData) {
  const charityId = formData.get('charityId') as string
  const percentage = parseInt(formData.get('percentage') as string, 10)

  if (!charityId || isNaN(percentage) || percentage < 10 || percentage > 100) {
    redirect('/charities?message=Invalid selection or percentage')
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase
    .from('users')
    .update({
      selected_charity_id: charityId,
      contribution_percentage: percentage
    })
    .eq('id', user.id)

  if (error) {
    redirect(`/charities/${charityId}?message=Failed to save: ${error.message}`)
  }

  revalidatePath('/dashboard')
  revalidatePath('/charities')
  redirect('/dashboard')
}
