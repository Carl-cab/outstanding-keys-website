'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Search, ArrowLeft, ChevronDown, Clock, CheckCircle, Star, Award, Wrench, Music2 } from "lucide-react"
import Link from "next/link"



export default function PackagesPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)

  const packages = [
    {
      id: 'coltrane-legacy',
      name: 'The Coltrane Legacy',
      level: '',
      duration: 'Requires bringing the action to the shop',
      tagline: 'Sophisticated. Powerful. Transcendent.',
      description: 'Our most elite service—crafted for pianos that deserve a complete transformation. The Coltrane Legacy goes beyond tone and tuning by restoring touch and responsiveness at the heart of the action. In addition to all services in the Armstrong Experience, this package includes action parts re-pinning to correct friction, eliminate sluggish keys, and restore precision to every note.',
      includes: [
        'Deep Cleaning (soundboard, key bed, action cavity)',
        'Full Action Lubrication',
        'Hammer Reshaping',
        'Action Parts Re-pinning (to correct excessive friction and restore key response)',
        'Tone Regulation',
        'Action Adjustments',
        'Pedal Regulation',
        'Minor Repairs'
      ],
      price: '',
      image: 'https://images.unsplash.com/photo-1571974599782-87624638275c?w=600&h=400&fit=crop',
      color: 'from-purple-600 to-indigo-700'
    },
    {
      id: 'armstrong-experience',
      name: 'The Armstrong Experience',
      level: '',
      duration: 'Full day',
      tagline: 'Bold, timeless, and masterfully expressive—like Satchmo himself.',
      description: 'For pianos that need a deep refresh inside and out. We clean, reshape, lubricate, regulate, and refine. The result: an instrument that feels alive and sounds magnificent.',
      includes: [
        'Deep Cleaning',
        'Full Action Lubrication',
        'Hammer Reshaping',
        'Tone Regulation',
        'Action Adjustments',
        'Pedal Regulation',
        'Minor Repairs',
        'Tuning'
      ],
      price: '',
      image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=400&fit=crop',
      color: 'from-amber-600 to-orange-700'
    },
    {
      id: 'ellington-package',
      name: 'The Ellington Package',
      level: '',
      duration: 'Half day',
      tagline: 'Elegant, expressive, and deeply nuanced—fit for a Duke.',
      description: 'A well-rounded upgrade for pianos needing more than just tuning. With regulation and tone refinement, your piano becomes more responsive and expressive—ready to perform with grace.',
      includes: [
        'Preliminary Cleaning',
        'Tone Regulation',
        'Action Adjustments',
        'Basic Lubrication',
        'Tuning',
        'Minor Repairs'
      ],
      price: '',
      image: 'https://images.unsplash.com/photo-1552422535-c45813c61732?w=600&h=400&fit=crop',
      color: 'from-emerald-600 to-teal-700'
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
                    <Link href="/tuning" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Tuning</Link>
                    <Link href="/appraisals" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Appraisals</Link>
                    <Link href="/packages" className="block py-1 text-[#B8860B] font-semibold">Service Packages</Link>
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
                  <Link href="/tuning" className="w-full">Tuning</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/appraisals" className="w-full">Appraisals</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/packages" className="w-full text-[#B8860B] font-semibold">Service Packages</Link>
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
              <Music2 className="w-8 h-8" />
              <Badge className="bg-white/20 text-white">JAZZ LEGENDS INSPIRED</Badge>
            </div>
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Service Packages</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Comprehensive piano care packages inspired by jazz legends, designed to transform your instrument's performance
            </p>
          </div>
        </div>
      </section>

      {/* Package Selection Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={pkg.id}
                className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group relative"
                onMouseEnter={() => setSelectedPackage(pkg.id)}
                onMouseLeave={() => setSelectedPackage(null)}
              >
                <div className="relative h-80">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${pkg.image}')` }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-80 transition-opacity duration-300 group-hover:opacity-70`}></div>
                  </div>



                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h2 className="text-3xl font-bold mb-2" style={{fontFamily: 'Playfair Display, serif'}}>
                      {pkg.name}
                    </h2>
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm opacity-90">({pkg.duration})</span>
                    </div>
                    <p className="text-lg italic mb-4 opacity-95">
                      {pkg.tagline}
                    </p>

                    <a
                      href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-[#B8860B] hover:bg-gray-100 px-6 py-3 transition-all duration-300 hover:scale-105 w-full justify-center inline-flex items-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                      Book Package
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#B8860B] mb-16" style={{fontFamily: 'Playfair Display, serif'}}>
            Package Details
          </h2>

          <div className="space-y-20">
            {packages.map((pkg, index) => (
              <div key={pkg.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div>

                    <h3 className="text-4xl font-bold text-[#B8860B] mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
                      {pkg.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-[#B8860B]" />
                      <span className="text-lg font-medium text-[#B8860B]">({pkg.duration})</span>
                    </div>
                    <p className="text-lg italic text-gray-700 mb-6">
                      {pkg.tagline}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl font-semibold text-[#B8860B] mb-6 flex items-center gap-2">
                      <Wrench className="w-6 h-6" />
                      Includes:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {pkg.includes.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-[#B8860B] mb-2 flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Outstanding Keys Guarantee
                    </h4>
                    <p className="text-gray-700">
                      30-day satisfaction guarantee. If you're not completely satisfied with your service,
                      we'll return to address any concerns at no additional charge.
                    </p>
                  </div>

                  <a
                    href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-gradient-to-r ${pkg.color} hover:opacity-90 text-white px-8 py-4 text-lg transition-all duration-300 hover:scale-105 inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50`}
                  >
                    Book {pkg.name}
                  </a>
                </div>

                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${pkg.image}')` }}
                    ></div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-20`}></div>
                  </div>

                  <div className="absolute -bottom-4 -right-4 bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-yellow-500" />
                      <span className="font-semibold text-[#B8860B]">{pkg.level} SERVICE</span>
                    </div>
                    <div className="text-2xl font-bold text-[#B8860B]">{pkg.price.split(' ')[2]}</div>
                    <div className="text-sm text-gray-600">{pkg.duration}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-[#faf8f6]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#B8860B] mb-16" style={{fontFamily: 'Playfair Display, serif'}}>
            Package Comparison
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
              <thead className="bg-[#B8860B] text-white">
                <tr>
                  <th className="text-left p-6 font-semibold">Service</th>
                  <th className="text-center p-6 font-semibold">Ellington Package</th>
                  <th className="text-center p-6 font-semibold">Armstrong Experience</th>
                  <th className="text-center p-6 font-semibold">Coltrane Legacy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-6 font-medium text-[#B8860B]">Duration</td>
                  <td className="p-6 text-center">Half day</td>
                  <td className="p-6 text-center">Full day</td>
                  <td className="p-6 text-center">Shop service</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-6 font-medium text-[#B8860B]">Deep Cleaning</td>
                  <td className="p-6 text-center">Preliminary</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-green-500 mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-[#B8860B]">Action Re-pinning</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-6 font-medium text-[#B8860B]">Hammer Reshaping</td>
                  <td className="p-6 text-center">—</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-green-500 mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-green-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium text-[#B8860B]">Price Range</td>
                  <td className="p-6 text-center font-semibold">$300+</td>
                  <td className="p-6 text-center font-semibold">$500+</td>
                  <td className="p-6 text-center font-semibold">$800+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Transform Your Piano Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Choose the perfect service package to restore your piano's performance and bring out its full potential
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Schedule Service Package
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg">
                Discuss Your Needs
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
