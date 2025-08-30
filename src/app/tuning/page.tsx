'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Search, ArrowLeft, ChevronDown, Clock, CheckCircle, Music } from "lucide-react"
import Link from "next/link"



export default function TuningPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [hoveredService, setHoveredService] = useState<string | null>(null)

  const services = [
    {
      id: 'basie-extended',
      name: 'The Basie Extended Session',
      duration: '2 hours',
      tagline: 'Same Count. A little more time to get the groove back.',
      description: 'For pianos that have drifted significantly out of pitch. We perform a pitch correction first, then fine-tune everything to bring it all back to center.',
      image: '/api/placeholder/600/400', // This will be replaced with the first attached image
      includes: [
        'Light Cleaning',
        'Piano Inspection',
        'Pitch Correction',
        'Fine tuning'
      ],
      guarantee: '30-day coverage—free return visit if needed.',
      price: ''
    },
    {
      id: 'basie-session',
      name: 'The Basie Session',
      duration: '1 hour',
      tagline: 'Smooth, straightforward, and timeless—like Count himself.',
      description: 'A fine-tuning service for regularly maintained pianos that are already close to pitch. Quick, effective, and full of swing.',
      image: '/api/placeholder/600/400', // This will be replaced with the second attached image
      includes: [
        'Light Cleaning',
        'Piano Inspection',
        'Fine Tuning'
      ],
      guarantee: '30-day coverage—free return visit if anything\'s off.',
      price: ''
    }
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
                    <Link href="/tuning" className="block py-1 text-[#B8860B] font-semibold">Tuning</Link>
                    <Link href="/appraisals" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Appraisals</Link>
                    <Link href="/packages" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Service Packages</Link>
                  </div>
                </div>
                <Link href="/gallery" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Performances</Link>
                <Link href="/contact" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Contact</Link>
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
                <Button variant="ghost" className="text-[#B8860B] font-semibold flex items-center gap-1">
                  Services
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem>
                  <Link href="/tuning" className="w-full text-[#B8860B] font-semibold">Tuning</Link>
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
            <div className="flex items-center justify-center gap-2 mb-4">
              <Music className="w-8 h-8" />
              <Badge className="bg-white/20 text-white">JAZZ-INSPIRED TUNING</Badge>
            </div>
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Piano Tuning Services</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Jazz-inspired tuning sessions that bring your piano back to perfect pitch with style and precision
            </p>
          </div>
        </div>
      </section>

      {/* Service Selection */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card
                key={service.id}
                className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group"
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="relative h-80">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: index === 0
                        ? "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=400&fit=crop')"
                        : "url('https://images.unsplash.com/photo-1552422535-c45813c61732?w=600&h=400&fit=crop')"
                    }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-30"></div>
                  </div>

                  <div className="absolute top-6 left-6">
                    <Badge className="bg-[#B8860B] text-white px-4 py-2">
                      {service.duration}
                    </Badge>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-3xl font-bold mb-2" style={{fontFamily: 'Playfair Display, serif'}}>
                      {service.name}
                    </h2>
                    <p className="text-lg italic mb-4 opacity-90">
                      {service.tagline}
                    </p>
                    <p className="text-sm mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex items-center justify-center">
                      <a
                        href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-[#B8860B] hover:bg-gray-100 px-6 py-3 transition-all duration-300 hover:scale-105 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Descriptions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#B8860B] mb-16" style={{fontFamily: 'Playfair Display, serif'}}>
            Service Details
          </h2>

          <div className="space-y-16">
            {services.map((service) => (
              <div key={service.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-[#B8860B] mb-2" style={{fontFamily: 'Playfair Display, serif'}}>
                      {service.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-[#B8860B]" />
                      <span className="text-lg font-medium text-[#B8860B]">({service.duration})</span>
                    </div>
                    <p className="text-lg italic text-gray-700 mb-4">
                      {service.tagline}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-[#B8860B] mb-4">Includes:</h4>
                    <ul className="space-y-2">
                      {service.includes.map((item, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-lg font-semibold text-[#B8860B] mb-2">Guarantee:</h4>
                    <p className="text-gray-700">{service.guarantee}</p>
                  </div>
                </div>

                <div className="relative">
                  <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: service.id === 'basie-extended'
                          ? "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&h=400&fit=crop')"
                          : "url('https://images.unsplash.com/photo-1552422535-c45813c61732?w=600&h=400&fit=crop')"
                      }}
                    ></div>
                    <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  </div>

                  <div className="mt-6 text-center">
                    <a
                      href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white px-8 py-3 text-lg inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                      Book {service.name}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Ready to Get Your Piano in Perfect Pitch?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Choose the tuning service that matches your piano's needs and experience the Outstanding Keys difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Schedule Tuning Service
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg">
                Have Questions?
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
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family/Inter:wght@300;400;500;600&display=swap');

        h1, h2, h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
      `}</style>
    </div>
  )
}
