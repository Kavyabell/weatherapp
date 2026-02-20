export default function UnitToggle({ value, onChange }) {
  const options = [
    { id: 'm', label: '°C' },
    { id: 'f', label: '°F' },
    { id: 's', label: 'K' },
  ]

  return (
    <div className="flex rounded-xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur-md">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            value === opt.id
              ? 'bg-white/25 text-white'
              : 'text-white/70 hover:bg-white/10 hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
