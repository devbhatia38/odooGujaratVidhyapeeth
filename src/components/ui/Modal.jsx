import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, open, onClose, children, size = 'md' }) {
    useEffect(() => {
        if (open) document.body.style.overflow = 'hidden'
        else document.body.style.overflow = ''
        return () => { document.body.style.overflow = '' }
    }, [open])

    if (!open) return null

    const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
            <div className={`relative w-full ${sizes[size]} bg-surface-card border border-surface-border rounded-2xl shadow-2xl animate-fade-in`}>
                <div className="flex items-center justify-between p-5 border-b border-surface-border">
                    <h2 className="text-base font-semibold text-slate-100">{title}</h2>
                    <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg">
                        <X size={18} />
                    </button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    )
}
