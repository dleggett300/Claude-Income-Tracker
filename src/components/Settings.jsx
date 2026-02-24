export default function Settings({ services, onChange, onBack }) {
  function handleNameChange(id, name) {
    onChange(services.map(s => s.id === id ? { ...s, name } : s))
  }

  function handleRateChange(id, value) {
    const rate = parseFloat(value)
    onChange(services.map(s => s.id === id ? { ...s, rate: isNaN(rate) ? 0 : rate } : s))
  }

  function handleDelete(id) {
    onChange(services.filter(s => s.id !== id))
  }

  function handleMoveUp(index) {
    if (index === 0) return
    const next = [...services]
    ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
    onChange(next)
  }

  function handleMoveDown(index) {
    if (index === services.length - 1) return
    const next = [...services]
    ;[next[index + 1], next[index]] = [next[index], next[index + 1]]
    onChange(next)
  }

  function handleAdd() {
    onChange([...services, { id: crypto.randomUUID(), name: '', rate: 0 }])
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white transition-colors text-xl leading-none"
            aria-label="Back"
          >
            ←
          </button>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
        </div>

        {/* Services list */}
        <label className="block text-sm font-medium text-gray-400 mb-3">Services</label>
        <div className="space-y-2 mb-4">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg px-3 py-3"
            >
              {/* Reorder buttons */}
              <div className="flex flex-col flex-shrink-0">
                <button
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  className="text-gray-500 hover:text-gray-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs leading-none p-1"
                  aria-label="Move up"
                >
                  ▲
                </button>
                <button
                  onClick={() => handleMoveDown(index)}
                  disabled={index === services.length - 1}
                  className="text-gray-500 hover:text-gray-300 disabled:opacity-20 disabled:cursor-not-allowed text-xs leading-none p-1"
                  aria-label="Move down"
                >
                  ▼
                </button>
              </div>

              {/* Name */}
              <input
                type="text"
                value={service.name}
                onChange={e => handleNameChange(service.id, e.target.value)}
                placeholder="Service name"
                className="flex-1 bg-transparent text-white placeholder-gray-600 focus:outline-none min-w-0"
              />

              {/* Rate */}
              <div className="relative flex-shrink-0">
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                <input
                  type="number"
                  value={service.rate || ''}
                  onChange={e => handleRateChange(service.id, e.target.value)}
                  placeholder="0"
                  min="0"
                  step="1"
                  className="w-20 bg-gray-900 border border-gray-700 rounded pl-5 pr-2 py-1 text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* Delete */}
              <button
                onClick={() => handleDelete(service.id)}
                className="text-gray-500 hover:text-red-400 transition-colors text-xl leading-none flex-shrink-0 p-1 -mr-1"
                aria-label="Delete service"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={handleAdd}
          className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          + Add service
        </button>
      </div>
    </div>
  )
}
