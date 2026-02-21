export default function LoadingSpinner({ size = 'md', center = false }) {
    const sz = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
    const spinner = (
        <div className={`${sz[size]} border-2 border-brand-500 border-t-transparent rounded-full animate-spin`} />
    )
    if (center) return <div className="flex items-center justify-center py-12">{spinner}</div>
    return spinner
}
