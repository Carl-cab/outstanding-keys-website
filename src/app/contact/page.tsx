'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Menu,
  Search,
  ArrowLeft,
  ChevronDown,
  Phone,
  Mail
} from "lucide-react"
import Link from "next/link"


export default function ContactPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@outstandingkeys.com',
      description: 'Send us a detailed message',
      action: 'Send Email'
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
                    <Link href="/packages" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Service Packages</Link>
                  </div>
                </div>
                <a href="/gallery" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Performances</a>
                <a href="/contact" className="block py-2 text-lg text-[#B8860B] font-semibold">Contact</a>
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

            <Link href="/contact" className="text-[#B8860B] font-semibold transition-colors">Contact</Link>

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
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Contact Us</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Get in touch with our expert team for all your piano service needs
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mb-16 max-w-md mx-auto">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#9A7B0A] transition-colors">
                    <method.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#B8860B] mb-2">{method.title}</h3>
                  <p className="text-lg font-medium text-gray-800 mb-2">{method.value}</p>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  <Button variant="outline" className="group-hover:bg-[#B8860B] group-hover:text-white transition-all duration-300">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contact us today for expert piano services and experience the Outstanding Keys difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-3 text-lg font-semibold flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Call (801) 376-2957
            </Button>
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg flex items-center gap-2 border rounded-md transition-colors justify-center"
            >
              Book Online
            </a>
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
