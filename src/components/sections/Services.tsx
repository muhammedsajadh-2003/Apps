import { Monitor, Smartphone, Battery, Droplets, Cpu, GlassWater } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
    {
        title: "Screen Replacement",
        description: "Premium OLED & LCD panels with original color accuracy and touch sensitivity.",
        icon: Smartphone,
    },
    {
        title: "Battery Service",
        description: "High-capacity genuine replacements to restore your device's all-day battery life.",
        icon: Battery,
    },
    {
        title: "Water Damage Repair",
        description: "Advanced ultrasonic cleaning and component-level repair for liquid-damaged devices.",
        icon: Droplets,
    },
    {
        title: "Logic Board Repair",
        description: "Precision micro-soldering and IC replacement for complex motherboard issues.",
        icon: Cpu,
    },
    {
        title: "Camera & Lens",
        description: "Repair or replacement of autofocus systems and shattered camera glass covers.",
        icon: Monitor,
    },
    {
        title: "Back Glass Fix",
        description: "Laser-precision rear glass replacement for a factory-fresh finish.",
        icon: GlassWater,
    },
]

export function Services() {
    return (
        <section id="services" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                            Comprehensive repair solutions.
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            We specialize in complex repairs that others turn away. Our certified technicians handle everything with surgical precision.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={cn(
                                "group relative p-8 rounded-3xl liquid-glass liquid-glass-hover hover:-translate-y-1"
                            )}
                        >
                            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                                <service.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary/60">
                                    Certified Repair
                                </span>
                                <button className="rounded-full bg-secondary p-2 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                    <Smartphone className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
