import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { SubmitButton } from '@/components/submit-button'

export default async function AdminCharities() {
  const supabase = await createClient()

  const { data: charities } = await supabase.from('charities').select('*').order('name')

  async function addCharity(formData: FormData) {
    'use server'
    const db = await createClient()
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    
    await db.from('charities').insert({ name, description })
    revalidatePath('/admin/charities')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Manage Charities</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Add Charity</h2>
          <form action={addCharity} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input type="text" name="name" required className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 sm:text-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea name="description" rows={3} required className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 sm:text-sm p-2 border"></textarea>
            </div>
            <SubmitButton className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2">Add Charity</SubmitButton>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contributions ($)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {charities?.map((charity) => (
                <tr key={charity.id}>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{charity.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 whitespace-nowrap">${charity.total_contributions}</td>
                </tr>
              ))}
              {(!charities || charities.length === 0) && (
                <tr>
                  <td colSpan={2} className="px-6 py-12 text-center text-sm text-slate-500">No charities added yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
