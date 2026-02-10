export function Footer() {
    return (
        <footer className="border-t py-12 md:py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-2xl font-bold tracking-tighter uppercase italic">
                                Apps
                            </span>
                            <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            Precision mobile service center dedicated to extending the life of your technology through expert craftsmanship and genuine components.
                        </p>
                        <div className="flex gap-4">
                            {/* Social links placeholders */}
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                                <span className="text-xs font-bold">Ig</span>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                                <span className="text-xs font-bold">Tw</span>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                                <span className="text-xs font-bold">Fb</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Location</h4>
                        <address className="not-italic text-sm text-muted-foreground leading-relaxed">
                            Padappanal, Kollam, Kerala<br />
                            <a href="tel:+919895591839" className="hover:text-foreground italic">
                                +91 9895591839
                            </a>
                        </address>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6">Hours</h4>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li className="flex justify-between">
                                <span>Mon - Fri</span>
                                <span>9:00 - 19:00</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Saturday</span>
                                <span>10:00 - 17:00</span>
                            </li>
                            <li className="flex justify-between font-bold text-foreground">
                                <span>Sunday</span>
                                <span>Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© 2026 APPS Mobile Service Center. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-foreground">Privacy Policy</a>
                        <a href="#" className="hover:text-foreground">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
