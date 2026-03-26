import { createClient } from '@/lib/supabase/server'
import { createDraw } from '@/app/actions/draws'
import { SubmitButton } from '@/components/submit-button'

export default async function AdminDraws() {
  const supabase = await createClient()

  const { data: draws } = await supabase
    .from('draws')
    .select('*')
    .order('year', { ascending: false })
    .order('month', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Draw Management</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Draw Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Create New Draw</h2>
          <form action={createDraw} className="space-y-4">
            <div>
              <label htmlFor="month" className="block text-sm font-medium text-slate-700 mb-1">Month (1-12)</label>
              <input type="number" name="month" id="month" min="1" max="12" required defaultValue={new Date().getMonth() + 1} className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
            </div>
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-slate-700 mb-1">Year</label>
              <input type="number" name="year" id="year" required defaultValue={new Date().getFullYear()} className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Type</label>
              <select name="type" id="type" className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option value="random">Random Number</option>
                <option value="weighted">Algorithm-based Weighted</option>
              </select>
            </div>
            <SubmitButton className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2">Create Draw</SubmitButton>
          </form>
        </div>

        {/* Draws List */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
             <h2 className="text-lg font-bold text-slate-900">Existing Draws</h2>
          </div>
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Prize Pool</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {draws?.map((draw) => (
                <tr key={draw.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                    {draw.month}/{draw.year}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 capitalize">{draw.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">${draw.prize_pool}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${draw.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {draw.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {draw.status === 'pending' && (
                      <button className="text-indigo-600 hover:text-indigo-900">Run Draw</button>
                    )}
                  </td>
                </tr>
              ))}
              {(!draws || draws.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">No draws created yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
