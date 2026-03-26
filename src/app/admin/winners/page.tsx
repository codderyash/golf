import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export default async function AdminWinners() {
  const supabase = await createClient()

  const { data: winners } = await supabase
    .from('winners')
    .select('*, results(*, users(full_name, email), draws(month, year))')
    .order('created_at', { ascending: false })

  async function updateStatus(formData: FormData) {
    'use server'
    const id = formData.get('id') as string
    const status = formData.get('status') as string
    
    const db = await createClient()
    await db.from('winners').update({ status }).eq('id', id)
    revalidatePath('/admin/winners')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-8">Winner Verification</h1>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Winner</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Draw</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Prize</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Proof</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {winners?.map((winner) => (
              <tr key={winner.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                  {winner.results?.users?.full_name || winner.results?.users?.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  {winner.results?.draws?.month}/{winner.results?.draws?.year}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">
                  ${winner.results?.prize_amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                  {winner.proof_image_url ? (
                    <a href={winner.proof_image_url} target="_blank" rel="noreferrer" className="underline">View Proof</a>
                  ) : 'Not uploaded'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 
                    ${winner.status === 'approved' ? 'bg-green-100 text-green-800' : 
                      winner.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                      winner.status === 'paid' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {winner.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  <form action={updateStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={winner.id} />
                    <select name="status" defaultValue={winner.status} className="text-sm border-slate-300 rounded-md p-1 border">
                      <option value="pending">Pending</option>
                      <option value="approved">Approve</option>
                      <option value="rejected">Reject</option>
                      <option value="paid">Mark Paid</option>
                    </select>
                    <button type="submit" className="text-indigo-600 hover:text-indigo-900 font-medium">Save</button>
                  </form>
                </td>
              </tr>
            ))}
            {(!winners || winners.length === 0) && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">No winners to verify.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
