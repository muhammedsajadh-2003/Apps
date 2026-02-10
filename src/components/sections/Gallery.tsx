import { useState } from "react"
import { ChevronRight } from "lucide-react"

const galleryItems = [
    {
        id: 1,
        title: "Screen Replacement",
        category: "Repairs",
        image: "/Screen Replacement.jpg",
        description: "Professional OLED screen replacement"
    },
    {
        id: 2,
        title: "Battery Service",
        category: "Maintenance",
        image: "/Battery Service.jpg",
        description: "High-capacity battery installation"
    },
    {
        id: 3,
        title: "Water Damage Recovery",
        category: "Repairs",
        image: "/Water Damage Recovery.jpg",
        description: "Ultrasonic cleaning process"
    },
    {
        id: 4,
        title: "Camera Lens Repair",
        category: "Camera",
        image: "/Camera Lens Repair.jpg",
        description: "Precision camera module replacement"
    },
    {
        id: 5,
        title: "Back Glass Replacement",
        category: "Cosmetic",
        image: "/Back Glass Replacement.jpg",
        description: "Laser-cut rear glass installation"
    },
    {
        id: 6,
        title: "Logic Board Repair",
        category: "Hardware",
        image: "/Logic Board Repair.jpg",
        description: "Micro-soldering components"
    },
    {
        id: 7,
        title: "Port Cleaning",
        category: "Maintenance",
        image: "/Port Cleaning.jpg",
        description: "Charging port restoration"
    },
    {
        id: 8,
        title: "Display Assembly",
        category: "Assembly",
        image: "/Display Assembly.jpg",
        description: "Full display assembly installation"
    }
]

const categories = ["All", "Repairs", "Maintenance", "Camera", "Cosmetic", "Hardware", "Assembly"]

export function Gallery() {
    const [selectedCategory, setSelectedCategory] = useState("All")

    const filteredItems = selectedCategory === "All"
        ? galleryItems
        : galleryItems.filter(item => item.category === selectedCategory)

    return (
        <section id="gallery" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                            Our Repair Work Gallery
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Browse our portfolio of completed repairs. From minor fixes to complex hardware restoration, we handle it all with precision and expertise.
                        </p>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                                selectedCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-foreground hover:bg-muted/80"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="group relative overflow-hidden rounded-lg bg-muted cursor-pointer transition-all duration-300 hover:shadow-lg"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden bg-gray-900">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                    <div>
                                        <p className="text-white text-sm font-medium mb-1">{item.category}</p>
                                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                                        <p className="text-white/80 text-sm mt-2">{item.description}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Card Footer */}
                            <div className="p-4">
                                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8 md:p-12">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-2">
                                Need your device repaired?
                            </h3>
                            <p className="text-muted-foreground text-lg max-w-lg">
                                Get your device looking and functioning like new with our expert repair services.
                            </p>
                        </div>
                        <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold whitespace-nowrap hover:bg-primary/90 transition-all hover:scale-105">
                            Book Now
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
