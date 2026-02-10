import { ShieldCheck, Clock, Award, Headphones } from "lucide-react"

const features = [
    {
        title: "Lifetime Warranty",
        description: "We stand by our work. All screen and battery repairs come with a limited lifetime warranty.",
        icon: ShieldCheck,
    },
    {
        title: "1-Hour Turnaround",
        description: "Most common repairs like screens and batteries are completed in under 60 minutes.",
        icon: Clock,
    },
    {
        title: "Certified Technicians",
        description: "Our team consists of industry-certified experts with years of experience and surgical precision.",
        icon: Award,
    },
    {
        title: "Genuine Parts",
        description: "We use only the highest quality, original specification components for all device repairs.",
        icon: Headphones,
    },
]

interface WhyChooseUsProps {
    onBook: () => void
}

export function WhyChooseUs({ onBook }: WhyChooseUsProps) {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Why professional repair matters.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Your devices contain your entire digital life. We treat every repair with the care and security it deserves.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-8 rounded-3xl liquid-glass liquid-glass-hover">
                            <div className="mb-6 h-16 w-16 flex items-center justify-center rounded-2xl bg-primary/5 text-primary">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 p-8 md:p-12 rounded-[2rem] bg-primary text-primary-foreground relative overflow-hidden">
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-xl text-center md:text-left">
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to fix your device?</h3>
                            <p className="text-primary-foreground/80">
                                Book an appointment online today and get a $10 discount on your first repair.
                            </p>
                        </div>
                        <button
                            onClick={onBook}
                            className="h-12 px-8 rounded-full bg-background text-foreground font-bold hover:bg-background/90 transition-colors whitespace-nowrap"
                        >
                            Book Now
                        </button>
                    </div>
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                </div>
            </div>
        </section>
    )
}
