import { ArrowRight, Smartphone, ShieldCheck, Zap } from "lucide-react"

interface HeroProps {
    onBook: () => void
}

export function Hero({ onBook }: HeroProps) {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
            {/* Background patterns */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
            </div>

            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-xs font-semibold mb-8 animate-in fade-in slide-in-from-bottom-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Open for repairs today
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl text-balance">
                        Expert repairs for the devices you{" "}
                        <span className="text-muted-foreground italic">can't live without.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl text-balance">
                        Premium mobile service center providing precision repairs with genuine parts and lightning-fast turnaround.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={onBook}
                            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground transition-all hover:scale-105 hover:bg-primary/90"
                        >
                            Request a Quote
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </button>
                        <button className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background px-8 text-sm font-bold text-foreground transition-all hover:bg-accent hover:text-accent-foreground">
                            Check Status
                        </button>
                    </div>

                    <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5" />
                            <span className="text-sm font-semibold uppercase tracking-widest">Warranty</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="h-5 w-5" />
                            <span className="text-sm font-semibold uppercase tracking-widest">Fast Fix</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Smartphone className="h-5 w-5" />
                            <span className="text-sm font-semibold uppercase tracking-widest">iPhone</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="h-5 w-5" />
                            <span className="text-sm font-semibold uppercase tracking-widest">Android</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
