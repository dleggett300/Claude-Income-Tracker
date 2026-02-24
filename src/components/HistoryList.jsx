function escapeCSV(val) {
  const str = String(val ?? '')
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

function exportCSV(entries) {
  const headers = ['Date', 'Services', 'Services Total', 'Other Items', 'Other Total', 'Notes', 'Total']

  const rows = entries.map(entry => {
    const serviceNames = entry.services.map(s => s.name).join('; ')
    const servicesTotal = entry.services.reduce((sum, s) => sum + (s.rate ?? 0), 0)
    const otherDesc = entry.otherItems.map(i => i.description).filter(Boolean).join('; ')
    const otherTotal = entry.otherItems.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0)
    return [
      entry.date,
      serviceNames,
      servicesTotal.toFixed(2),
      otherDesc,
      otherTotal.toFixed(2),
      entry.notes || '',
      (entry.total ?? 0).toFixed(2),
    ]
  })

  const csv = [headers, ...rows].map(row => row.map(escapeCSV).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `income-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 100)
}

export default function HistoryList({ entries, onDelete, onEdit }) {
  if (entries.length === 0) return null

  const validEntries = entries.filter(e => e && e.id && e.date && Array.isArray(e.services) && Array.isArray(e.otherItems))

  return (
    <div className="px-4 pt-4 pb-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-400">History</h2>
          <button
            onClick={() => exportCSV(validEntries)}
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Export CSV
          </button>
        </div>

      <div className="overflow-x-auto rounded-lg border border-gray-800">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-900 border-b border-gray-800">
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Date</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Services</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Other Items</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Notes</th>
              <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right whitespace-nowrap">Total</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {validEntries.map(entry => (
              <tr key={entry.id} className="bg-gray-950 hover:bg-gray-900 transition-colors">

                {/* Date */}
                <td className="px-4 py-3 text-gray-300 whitespace-nowrap align-top">
                  {formatDate(entry.date)}
                </td>

                {/* Services */}
                <td className="px-4 py-3 align-top">
                  {entry.services.length > 0 ? (
                    <div className="space-y-1">
                      {entry.services.map(s => (
                        <div key={s.id} className="flex items-baseline gap-2 whitespace-nowrap">
                          <span className="text-gray-300">{s.name}</span>
                          <span className="text-gray-600 text-xs">${(s.rate ?? 0).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-700">—</span>
                  )}
                </td>

                {/* Other Items */}
                <td className="px-4 py-3 align-top hidden sm:table-cell">
                  {entry.otherItems.length > 0 ? (
                    <div className="space-y-1">
                      {entry.otherItems.map(item => (
                        <div key={item.id} className="flex items-baseline gap-2">
                          <span className="text-gray-300">{item.description || 'Other'}</span>
                          <span className="text-gray-600 text-xs">${(parseFloat(item.amount) || 0).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-700">—</span>
                  )}
                </td>

                {/* Notes */}
                <td className="px-4 py-3 align-top text-gray-500 italic max-w-xs hidden sm:table-cell">
                  {entry.notes || <span className="text-gray-700 not-italic">—</span>}
                </td>

                {/* Total */}
                <td className="px-4 py-3 align-top text-right whitespace-nowrap">
                  <span className="text-white font-bold">${(entry.total ?? 0).toFixed(2)}</span>
                </td>

                {/* Actions */}
                <td className="px-4 py-3 align-top whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onEdit(entry)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(entry.id)}
                      className="text-gray-600 hover:text-red-400 transition-colors text-lg leading-none p-1 -mr-1"
                      aria-label="Delete entry"
                    >
                      ×
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-')
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
