import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

interface NavbarProps {
    onBook: () => void
}

export function Navbar({ onBook }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300 border-b",
                scrolled
                    ? "border-border/40 bg-background/80 backdrop-blur-md py-3"
                    : "border-transparent bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold tracking-tighter uppercase italic">
                        Apps
                    </span>
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {["Services", "Repair Status", "About", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <button
                        onClick={onBook}
                        className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                    >
                        Book a Repair
                    </button>
                </div>
            </div>
        </nav>
    )
}
