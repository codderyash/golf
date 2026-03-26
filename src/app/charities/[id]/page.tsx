import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { CharityDetailClient } from './client'

export default async function CharityDetailPage(props: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ message?: string }>
}) {
  const { id } = await props.params
  const searchParams = await props.searchParams

  const supabase = await createClient()
  
  const { data: charity } = await supabase
    .from('charities')
    .select('*')
    .eq('id', id)
    .single()

  if (!charity) {
    notFound()
  }

  const { data: { user } } = await supabase.auth.getUser()
  
  let profile = null
  if (user) {
    const { data } = await supabase
      .from('users')
      .select('selected_charity_id, contribution_percentage')
      .eq('id', user.id)
      .single()
    profile = data
  }

  return <CharityDetailClient charity={charity} profile={profile} searchParams={searchParams} />
}
