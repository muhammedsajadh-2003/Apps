import React, { useState } from 'react'
import { X, CheckCircle2 } from 'lucide-react'

interface BookingDialogProps {
    isOpen: boolean
    onClose: () => void
}

export function BookingDialog({ isOpen, onClose }: BookingDialogProps) {
    const [submitted, setSubmitted] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        device: '',
        issue: ''
    })

    if (!isOpen) return null

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
        // Reset after a delay
        setTimeout(() => {
            setSubmitted(false)
            onClose()
        }, 3000)
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="relative w-full max-w-lg overflow-hidden rounded-3xl liquid-glass shadow-2xl animate-in zoom-in-95 duration-300">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 rounded-full hover:bg-muted transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-8">
                    {!submitted ? (
                        <>
                            <h2 className="text-3xl font-bold tracking-tight mb-2">Book a Repair</h2>
                            <p className="text-muted-foreground mb-8">
                                Give us a few details and we'll get back to you within 30 minutes.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full h-11 px-4 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full h-11 px-4 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-1.5 block">Device Model</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="iPhone 15 Pro"
                                            className="w-full h-11 px-4 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                            value={formData.device}
                                            onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">What's wrong?</label>
                                    <textarea
                                        required
                                        rows={3}
                                        placeholder="Screen is cracked, battery draining fast..."
                                        className="w-full px-4 py-3 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                        value={formData.issue}
                                        onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full h-12 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-[0.98] mt-4"
                                >
                                    Confirm Booking
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-10 text-center animate-in zoom-in-95 duration-500">
                            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                                <CheckCircle2 className="h-10 w-10 text-primary" />
                            </div>
                            <h2 className="text-3xl font-bold tracking-tight mb-2">Request Received!</h2>
                            <p className="text-muted-foreground">
                                We've received your repair request. Our technician will contact you shortly at <b>{formData.email}</b>.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
