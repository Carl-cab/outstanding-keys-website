'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Search, ArrowLeft, ChevronDown, FileText, Shield, DollarSign, CheckCircle, Award, Home, Scale } from "lucide-react"
import Link from "next/link"


export default function AppraisalsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const appraisalTypes = [
    {
      icon: Shield,
      title: "Insurance Appraisals",
      description: "Comprehensive valuation for insurance coverage, ensuring your piano is properly protected against damage, theft, or loss."
    }
  ]

  const benefits = [
    "Certified professional appraisers with Piano Technicians Guild credentials",
    "Detailed written reports with photographs and documentation",
    "Comprehensive condition assessment and market analysis",
    "Quick turnaround time - typically completed within 48 hours",
    "Accepted by all major insurance companies",
    "Court-admissible documentation for legal proceedings"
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
                    <Link href="/appraisals" className="block py-1 text-[#B8860B] font-semibold">Appraisals</Link>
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
                  <Link href="/tuning" className="w-full">Tuning</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/appraisals" className="w-full text-[#B8860B] font-semibold">Appraisals</Link>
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
              <FileText className="w-8 h-8" />
              <Badge className="bg-white/20 text-white">PROFESSIONAL VALUATION</Badge>
            </div>
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Piano Assessment</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Professional piano valuations for insurance, estate planning, resale, and legal purposes
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop"
                  alt="Professional piano appraisal documentation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10"></div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#B8860B] text-white p-6 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">$100+</div>
                <div className="text-sm">Starting Price</div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-bold text-[#B8860B] mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
                  Strayhorn Assessment
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Refined. Insightful. Understated brilliance.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Before a piano can sing, it must be understood. the Strayhorn Assessment offers a discerning look into your piano's condition. Whether you're evaluating before a purchase, planning long-term maintenance, or simply want to know where your instrument stands, this service delivers clarity with grace.
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-[#B8860B] mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  Why Choose Our Assesment?
                </h3>
                <ul className="space-y-2">
                  {benefits.slice(0, 3).map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white px-8 py-3 text-lg inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              >
                Schedule Assesment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Appraisal Types */}
      <section className="py-16 bg-[#faf8f6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#B8860B] mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
              Types of Assessments We Provide
            </h2>
            <p className="text-xl text-gray-600">Professional valuations for every situation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {appraisalTypes.map((type, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#9A7B0A] transition-colors">
                    <type.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#B8860B] mb-4">{type.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{type.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-[#B8860B] mb-8" style={{fontFamily: 'Playfair Display, serif'}}>
                What's Included in Every Assessment
              </h2>

              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold text-[#B8860B] mb-4">Comprehensive Assessment</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Piano manufacturer, model, and serial number identification</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Age and manufacturing date verification</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Detailed condition assessment of all major components</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold text-[#B8860B] mb-4">Market Analysis</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Current fair market value</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Replacement cost for insurance purposes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Regional market comparisons</span>
                    </li>
                  </ul>
                </Card>

                <Card className="p-6">
                  <h3 className="text-xl font-semibold text-[#B8860B] mb-4">Professional Documentation</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Detailed written report with professional photographs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Appraiser credentials and certifications</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Digital and printed copies provided</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>

            <div className="space-y-8">
              <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=400&fit=crop"
                  alt="Piano appraisal process"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 p-4 rounded-lg">
                  <h4 className="font-semibold text-[#B8860B] mb-2">Fast Turnaround</h4>
                  <p className="text-sm text-gray-700">Most assesment completed within 48 hours of inspection</p>
                </div>
              </div>

              <div className="bg-[#B8860B] text-white p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
                  Need an Assesment?
                </h3>
                <p className="mb-6 opacity-90">
                  Schedule your professional piano appraisal today. Our certified appraisers will provide you with comprehensive documentation for all your needs.
                </p>
                <a
                  href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#B8860B] hover:bg-gray-100 w-full justify-center inline-flex items-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
                >
                  Schedule Assessment
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Get Your Professional Strayhorn Assessment Today
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Trust our certified professionals to provide accurate, comprehensive piano valuations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-gray-100 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-[#8a6205]"
            >
              Schedule Appraisal
            </a>
            <Link href="/contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg">
                Ask Questions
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
