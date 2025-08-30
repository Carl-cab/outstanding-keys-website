'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Menu,
  Search,
  ArrowLeft,
  ChevronDown,
  Award,
  Heart,
  Music,
  GraduationCap,
  CheckCircle
} from "lucide-react"
import Link from "next/link"


export default function AboutPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const professionalTraining = [
    "Diploma in Piano Technology, National Conservatory (DR)",
    "Bachelor's in Commercial Music Production, UVU",
    "Renner Academy graduate (Arizona)",
    "Registered Piano Technician (RPT)"
  ]

  const careerHighlights = [
    "Piano technician for Juan Luis Guerra",
    "Recording session with Carlitos del Puerto",
    "On-stage work with Brazilian singer Djavan",
    "Former jazz piano professor; National Choir instructor"
  ]

  return (
    <div className="min-h-screen bg-[#faf8f6]">


      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo - Left Side */}
          <Link href="/" className="flex items-center">
            <div className="h-12 flex items-center justify-center">
              <img
                src="/images/outstanding-keys-logo.jpg"
                alt="Outstanding Keys"
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-6 h-6 text-gray-600" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold text-[#B8860B]">Services</p>
                  <div className="pl-4 space-y-1">
                    <Link href="/tuning" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Tuning</Link>
                    <Link href="/appraisals" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Appraisals</Link>
                    <Link href="/packages" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Service Packages</Link>
                  </div>
                </div>
                <a href="/gallery" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Performances</a>
                <a href="/contact" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Contact</a>
                <a
                  href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#B8860B] hover:bg-[#9A7B0A] text-white mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
                >
                  Book Online
                </a>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Desktop Navigation - Center */}
          <nav className="hidden lg:flex items-center space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-gray-600 hover:text-[#B8860B] transition-colors flex items-center gap-1">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem>
                  <Link href="/tuning" className="w-full">Tuning</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/appraisals" className="w-full">Appraisals</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/packages" className="w-full">Service Packages</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/gallery" className="text-gray-600 hover:text-[#B8860B] transition-colors">Performances</Link>

            <Link href="/contact" className="text-gray-600 hover:text-[#B8860B] transition-colors">Contact</Link>

            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
            >
              Book Online
            </a>
          </nav>

          {/* Right Side - Search Only */}
          <div className="flex items-center">
            <Search className="w-6 h-6 text-gray-600 hover:text-[#B8860B] cursor-pointer transition-colors" />
          </div>
        </div>
      </header>

      {/* Profile Dialog */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#B8860B]">Jose Cabrera</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Jose Cabrera is a seasoned piano technician, concert pianist, and educator with over two decades of experience in piano performance and maintenance. Originally from the Dominican Republic, Jose studied Piano Performance at the National Conservatory of Music in Santo Domingo, where he also earned a diploma in piano technology under the mentorship of renowned Swedish concert technician Claes Mart.
              </p>
              <p>
                In addition to his work as a jazz piano professor and National Choir instructor in the Dominican Republic, Jose built a reputation as a trusted piano technician and performer. After moving to the United States in 2017, he earned a Bachelor's Degree in Commercial Music Production from Utah Valley University and continued his training at the prestigious Renner Academy in Arizona. He is a Registered Piano Technician (RPT), certified by the Piano Technicians Guild—an industry benchmark for technical excellence and professionalism.
              </p>
              <p>
                Jose brings the same precision and artistry to piano maintenance as he does to the concert stage. He has collaborated with world-class artists, including Juan Luis Guerra as piano technician, bassist Carlitos del Puerto (of Chick Corea's New Trio) in recording session, and with Brazilian singer Djavan, on stage. His deep understanding of piano mechanics and tone allows him to deliver a masterful touch that enhances each instrument's performance.
              </p>
              <p>
                At Outstanding Keys, Jose combines his expertise as a technician and musician to provide personalized, high-quality piano care—from fine tunings and voicing to full action regulation and restoration. Whether you're a student, educator, or professional performer, your piano is in expert hands.
              </p>
              <p>
                Jose lives in Utah with his wife, Alanna, and their four children.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Page Header */}
      <section className="bg-[#B8860B] py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>About Jose Cabrera</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Dedicated professional committed to your piano's excellence
            </p>
          </div>
        </div>
      </section>

      {/* Jose Cabrera Profile */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <Card className="overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1 p-8 bg-gradient-to-br from-[#B8860B] to-[#9A7B0A] text-white text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img
                    src="/images/jose-cabrera-profile.jpg"
                    alt="Jose Cabrera"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="text-2xl font-bold mb-2">Jose Cabrera</h2>
                <p className="text-lg opacity-90 mb-4">Master Piano Technician</p>
                <Badge className="bg-white text-[#B8860B] mb-6">RPT Certified</Badge>

                <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] w-full">
                      View Profile
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>

              <div className="md:col-span-2 p-8">
                <div className="space-y-8">
                  {/* Professional Training */}
                  <div>
                    <h3 className="text-xl font-bold text-[#B8860B] mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Professional Training
                    </h3>
                    <div className="grid gap-3">
                      {professionalTraining.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career Highlights */}
                  <div>
                    <h3 className="text-xl font-bold text-[#B8860B] mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Career Highlights
                    </h3>
                    <div className="grid gap-3">
                      {careerHighlights.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Music className="w-5 h-5 text-[#B8860B] flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Experience Expert Piano Care
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Trust your piano to Jose's expert hands and experience the Outstanding Keys difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center rounded-md transition-colors"
            >
              Book Online
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg">
                Contact Jose
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-600">© 2025 Outstanding Keys. All rights reserved.</p>
        </div>
      </footer>



      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');

        h1, h2, h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
      `}</style>
    </div>
  )
}
