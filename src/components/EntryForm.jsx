import { useState } from 'react'

function today() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function EntryForm({ onSave, editingEntry = null, onCancel = null, services = [], onOpenSettings }) {
  const [date, setDate] = useState(editingEntry ? editingEntry.date : today())
  const [selected, setSelected] = useState(
    editingEntry
      ? Object.fromEntries(editingEntry.services.map(s => [s.id, s.rate]))
      : {}
  )
  const [otherItems, setOtherItems] = useState(
    editingEntry ? editingEntry.otherItems.map(i => ({ ...i })) : []
  )
  const [notes, setNotes] = useState(editingEntry ? editingEntry.notes || '' : '')

  function toggleService(id, rate) {
    setSelected(prev => {
      const next = { ...prev }
      if (id in next) {
        delete next[id]
      } else {
        next[id] = rate
      }
      return next
    })
  }

  function addOtherItem() {
    setOtherItems(prev => [...prev, { id: crypto.randomUUID(), description: '', amount: '' }])
  }

  function updateOtherItem(id, field, value) {
    setOtherItems(prev =>
      prev.map(item => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  function removeOtherItem(id) {
    setOtherItems(prev => prev.filter(item => item.id !== id))
  }

  const servicesTotal = services.filter(s => selected[s.id]).reduce((sum, s) => sum + s.rate, 0)
  const otherTotal = otherItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0)
  const total = servicesTotal + otherTotal

  function handleSubmit() {
    const selectedServices = services.filter(s => selected[s.id])
    const entry = {
      id: editingEntry ? editingEntry.id : crypto.randomUUID(),
      date,
      services: selectedServices,
      otherItems: otherItems.filter(i => i.description && parseFloat(i.amount) > 0),
      notes: notes.trim(),
      total,
    }
    onSave(entry)
    setDate(today())
    setSelected({})
    setOtherItems([])
    setNotes('')
  }

  return (
    <div className="bg-gray-950 text-gray-100 flex flex-col items-center px-4 pt-10 pb-8">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">
            {editingEntry ? 'Edit Entry' : 'New Entry'}
          </h1>
          <button
            onClick={onOpenSettings}
            className="text-sm text-gray-400 hover:text-white transition-colors p-2 -mr-2"
          >
            Settings
          </button>
        </div>

        {/* Date */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Services */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">Services</label>
          <div className="space-y-2">
            {services.map(({ id, name, rate }) => {
              const checked = id in selected
              return (
                <label
                  key={id}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border cursor-pointer transition-colors ${
                    checked
                      ? 'bg-indigo-900/40 border-indigo-500'
                      : 'bg-gray-800 border-gray-700 hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleService(id, rate)}
                      className="w-4 h-4 accent-indigo-500"
                    />
                    <span className="text-white">{name}</span>
                  </div>
                  <span className="text-gray-400 text-sm">${rate.toFixed(2)}</span>
                </label>
              )
            })}
          </div>
        </div>

        {/* Other Items */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-400 mb-2">Other</label>
          <div className="space-y-2">
            {otherItems.map(item => (
              <div key={item.id} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Description"
                  value={item.description}
                  onChange={e => updateOtherItem(item.id, 'description', e.target.value)}
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={item.amount}
                    min="0"
                    onChange={e => updateOtherItem(item.id, 'amount', e.target.value)}
                    className="w-24 bg-gray-800 border border-gray-700 rounded-lg pl-6 pr-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  onClick={() => removeOtherItem(item.id)}
                  className="text-gray-500 hover:text-red-400 transition-colors text-xl leading-none px-1"
                  aria-label="Remove item"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={addOtherItem}
            className="mt-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            + Add item
          </button>
        </div>

        {/* Total */}
        <div className="flex items-center justify-between bg-gray-800 rounded-lg px-4 py-4 border border-gray-700 mb-6">
          <span className="text-gray-400 font-medium">Total</span>
          <span className="text-2xl font-bold text-white">${total.toFixed(2)}</span>
        </div>

        {/* Notes */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-400 mb-1">Notes <span className="text-gray-600 font-normal">(optional)</span></label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="e.g. Rush job for client X, included travel"
            rows={2}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        {/* Submit / Cancel */}
        <button
          onClick={handleSubmit}
          disabled={total === 0}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg px-4 py-3 transition-colors"
        >
          {editingEntry ? 'Update Entry' : 'Save Entry'}
        </button>
        {onCancel && (
          <button
            onClick={onCancel}
            className="w-full mt-2 text-gray-400 hover:text-gray-200 font-medium py-2 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}
