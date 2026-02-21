export default function StatusPill({ status }) {
    const label = status?.replace('_', ' ')
    return (
        <span className={`pill pill-${status}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
            {label}
        </span>
    )
}
