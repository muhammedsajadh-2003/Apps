import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Services } from "@/components/sections/Services"
import { Gallery } from "@/components/sections/Gallery"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { Footer } from "@/components/layout/Footer"
import { BookingDialog } from "@/components/booking/BookingDialog"
import { useState } from "react"

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const handleBookClick = () => setIsBookingOpen(true)

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/10 bg-texture">
        <Navbar onBook={handleBookClick} />
        <main>
          <Hero onBook={handleBookClick} />
          <Services />
          <Gallery />
          <WhyChooseUs onBook={handleBookClick} />
        </main>
        <Footer />
        <BookingDialog isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      </div>
    </ThemeProvider>
  )
}

export default App
