export default function GlassCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`
        glass rounded-2xl p-6 
        ${hover ? 'hover:glass-strong hover:scale-105 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}