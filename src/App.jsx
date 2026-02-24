import { useState } from 'react'
import EntryForm from './components/EntryForm'
import HistoryList from './components/HistoryList'
import Settings from './components/Settings'

const DEFAULT_SERVICES = [
  { id: 'flat-lay', name: 'Flat-Lay Photo', rate: 150 },
  { id: 'video-edit', name: 'Video Edit', rate: 200 },
  { id: 'on-site', name: 'On-Site Shoot', rate: 300 },
]

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem('entries') || '[]')
  } catch {
    return []
  }
}

function saveEntries(entries) {
  localStorage.setItem('entries', JSON.stringify(entries))
}

function loadServices() {
  try {
    const stored = JSON.parse(localStorage.getItem('services'))
    return Array.isArray(stored) && stored.length > 0 ? stored : DEFAULT_SERVICES
  } catch {
    return DEFAULT_SERVICES
  }
}

function saveServices(services) {
  localStorage.setItem('services', JSON.stringify(services))
}

export default function App() {
  const [entries, setEntries] = useState(loadEntries)
  const [services, setServices] = useState(loadServices)
  const [editingEntry, setEditingEntry] = useState(null)
  const [view, setView] = useState('main')

  function handleSave(entry) {
    const exists = entries.some(e => e.id === entry.id)
    const updated = exists
      ? entries.map(e => e.id === entry.id ? entry : e)
      : [entry, ...entries]
    setEntries(updated)
    saveEntries(updated)
    setEditingEntry(null)
  }

  function handleDelete(id) {
    const updated = entries.filter(e => e.id !== id)
    setEntries(updated)
    saveEntries(updated)
    if (editingEntry?.id === id) setEditingEntry(null)
  }

  function handleEdit(entry) {
    setEditingEntry(entry)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancel() {
    setEditingEntry(null)
  }

  function handleServicesChange(newServices) {
    setServices(newServices)
    saveServices(newServices)
  }

  if (view === 'settings') {
    return (
      <div className="min-h-screen bg-gray-950">
        <Settings
          services={services}
          onChange={handleServicesChange}
          onBack={() => setView('main')}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <EntryForm
        key={editingEntry?.id ?? 'new'}
        onSave={handleSave}
        editingEntry={editingEntry}
        onCancel={editingEntry ? handleCancel : null}
        services={services}
        onOpenSettings={() => setView('settings')}
      />
      <HistoryList entries={entries} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  )
}
