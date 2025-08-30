'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Search, Star, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import Link from "next/link"



// Add Google Fonts for enhanced typography
const fontImports = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
`

const heroSlides = [
  {
    id: 1,
    theme: "EXCELLENCE",
    subtitle: "OUTSTANDING CARE THAT INSPIRES...",
    image: "/images/IMG_9152.jpg"
  },
  {
    id: 2,
    theme: "PASSION",
    subtitle: "OUTSTANDING CARE THAT INSPIRES...",
    image: "https://i.imgur.com/GaSr0uk.jpg"
  },
  {
    id: 3,
    theme: "MASTERY",
    subtitle: "OUTSTANDING CARE THAT INSPIRES...",
    image: "https://i.imgur.com/qh8UY8n.jpg"
  },
  {
    id: 4,
    theme: "HARMONY",
    subtitle: "OUTSTANDING CARE THAT INSPIRES...",
    image: "https://i.imgur.com/Dw4qyrE.jpg"
  },
  {
    id: 5,
    theme: "OUTSTANDING KEYS",
    subtitle: "UNLOCKING YOUR MUSICAL POTENTIAL...",
    image: "https://i.imgur.com/SmYgu42.jpg"
  },
  {
    id: 6,
    theme: "OUTSTANDING KEYS",
    subtitle: "WHERE PRECISION AND PERFORMANCE MEET",
    image: "/images/outstanding-keys-logo.jpg",
    isLogo: true
  }
]

const services = [
  {
    id: 'tuning',
    title: 'Piano Tuning',
    category: 'PIANO',
    image: '/images/piano-tuning-new.jpg',
    description: 'Professional piano tuning services to keep your instrument sounding perfect.',
    details: 'Our certified technicians provide comprehensive piano tuning services using the latest technology and traditional techniques. We ensure your piano maintains its optimal sound quality and performance.',
    features: ['Standard Tuning', 'Pitch Correction', 'Fine Tuning', 'Seasonal Adjustments'],
    price: 'Starting at $150',
    link: '/tuning'
  },
  {
    id: 'packages',
    title: 'Service Packages',
    category: 'SERVICE',
    image: '/images/service-packages-new.jpg',
    description: 'Comprehensive service packages for complete piano care.',
    details: 'Our service packages combine multiple services for comprehensive piano care and maintenance.',
    features: ['Annual Maintenance', 'Seasonal Tuning', 'Cleaning Services', 'Priority Booking'],
    price: 'Starting at $300/year',
    link: '/packages'
  },
  {
    id: 'appraisal',
    title: 'Piano Appraisal',
    category: 'PIANO',
    image: '/images/appraisal-new.jpg',
    description: 'Professional piano appraisal services for insurance and resale.',
    details: 'Get accurate valuations from our certified appraisers for insurance, estate, or resale purposes.',
    features: ['Insurance Appraisals', 'Estate Valuations', 'Resale Assessments', 'Detailed Reports'],
    price: 'Starting at $200',
    link: '/appraisals'
  }
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTestimonialFormOpen, setIsTestimonialFormOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    email: '',
    rating: 5,
    title: '',
    message: '',
    service: ''
  })

  // Auto-rotate carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const handleTestimonialSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your testimonial! It will be reviewed and may appear on our website.')
    setIsTestimonialFormOpen(false)
    setTestimonialForm({
      name: '',
      email: '',
      rating: 5,
      title: '',
      message: '',
      service: ''
    })
  }

  const getServiceDetails = (serviceId: string) => {
    return services.find(service => service.id === serviceId)
  }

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
                    <Link href="/appraisals" className="block py-1 text-gray-600 hover:text-[#B8860B] transition-colors">Assessments</Link>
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

      {/* Testimonial Submission Modal */}
      <Dialog open={isTestimonialFormOpen} onOpenChange={setIsTestimonialFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#B8860B]">Share Your Experience</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleTestimonialSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="testimonial-name">Name *</Label>
                <Input
                  id="testimonial-name"
                  value={testimonialForm.name}
                  onChange={(e) => setTestimonialForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="testimonial-email">Email</Label>
                <Input
                  id="testimonial-email"
                  type="email"
                  value={testimonialForm.email}
                  onChange={(e) => setTestimonialForm(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="service-received">Service Received</Label>
              <Select value={testimonialForm.service} onValueChange={(value) => setTestimonialForm(prev => ({ ...prev, service: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select the service you received" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tuning">Piano Tuning</SelectItem>
                  <SelectItem value="packages">Service Package</SelectItem>
                  <SelectItem value="appraisal">Piano Appraisal</SelectItem>
                  <SelectItem value="repair">Piano Repair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="rating">Rating *</Label>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setTestimonialForm(prev => ({ ...prev, rating: star }))}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= testimonialForm.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="testimonial-title">Title</Label>
              <Input
                id="testimonial-title"
                value={testimonialForm.title}
                onChange={(e) => setTestimonialForm(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Brief headline for your review"
              />
            </div>

            <div>
              <Label htmlFor="testimonial-message">Your Review *</Label>
              <Textarea
                id="testimonial-message"
                value={testimonialForm.message}
                onChange={(e) => setTestimonialForm(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Tell us about your experience with Outstanding Keys..."
                rows={4}
                required
              />
            </div>

            <Button type="submit" className="w-full bg-[#B8860B] hover:bg-[#9A7B0A] text-white">
              Submit Review
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Service Detail Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-2xl">
          {selectedService && (() => {
            const service = getServiceDetails(selectedService)
            if (!service) return null

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-[#B8860B]">{service.title}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="relative h-48 overflow-hidden rounded-lg">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    >
                      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                    </div>
                    <div className="relative z-10 h-full flex items-end p-6">
                      <Badge className="bg-white bg-opacity-20">{service.category}</Badge>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">About This Service</h3>
                    <p className="text-gray-600">{service.details}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">What's Included</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-[#B8860B] rounded-full"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-[#B8860B]">{service.price}</span>
                    </div>
                    <a
                      href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
                    >
                      Book This Service
                    </a>
                  </div>
                </div>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>

      {/* Enhanced Hero Section with Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div
              className={`absolute inset-0 bg-center transition-all duration-1000 ${
                slide.isLogo ? 'bg-contain bg-no-repeat' : 'bg-cover'
              }`}
              style={{ backgroundImage: `url('${slide.image}')` }}
            ></div>
            {!slide.isLogo && <div className="absolute inset-0 bg-black bg-opacity-40"></div>}
            {!slide.isLogo && (
              <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
                <div className="animate-fade-in">
                  <p className="brand-subtitle text-sm mb-4 opacity-90">{slide.subtitle}</p>
                  <h1 className="hero-title text-6xl mb-8 transform transition-all duration-1000">{slide.theme}</h1>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Navigation arrows with hover effects */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Enhanced Dots indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-white scale-125'
                  : 'bg-white bg-opacity-40 hover:bg-opacity-70'
              }`}
            />
          ))}
        </div>

        {/* Enhanced Book Online Button */}
        <a
          href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
          target="_blank"
          rel="noopener noreferrer"
          className="outstanding-btn absolute bottom-8 right-8 text-white px-8 py-4 text-lg inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          Book Online!
        </a>
      </section>

      {/* Why Choose Outstanding Keys Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-wide text-gray-600 mb-4">WHY CHOOSE</p>
          <h2 className="text-4xl font-bold text-[#B8860B] mb-16">OUTSTANDING KEYS</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group cursor-pointer">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img src="https://ext.same-assets.com/2605311649/2916418315.png" alt="Quality" className="w-20 h-20 transition-all duration-300 group-hover:brightness-110" />
              </div>
              <h3 className="text-xl font-bold text-[#B8860B] mb-4 transition-colors duration-300 group-hover:text-[#9A7B0A]">QUALITY</h3>
              <p className="text-gray-600">Licensed and certified with 25+ years experience</p>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img src="https://ext.same-assets.com/2605311649/3390870408.png" alt="Trust" className="w-20 h-20 transition-all duration-300 group-hover:brightness-110" />
              </div>
              <h3 className="text-xl font-bold text-[#B8860B] mb-4 transition-colors duration-300 group-hover:text-[#9A7B0A]">TRUST</h3>
              <p className="text-gray-600">Quality guaranteed by our background checked tuners</p>
            </div>

            <div className="text-center group cursor-pointer">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img src="https://ext.same-assets.com/2605311649/1084800169.png" alt="Knowledge" className="w-20 h-20 transition-all duration-300 group-hover:brightness-110" />
              </div>
              <h3 className="text-xl font-bold text-[#B8860B] mb-4 transition-colors duration-300 group-hover:text-[#9A7B0A]">KNOWLEDGE</h3>
              <p className="text-gray-600">Training piano tuners & technicians worldwide</p>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-center">
            <div className="text-center group cursor-pointer">
              <svg width="240" height="120" viewBox="0 0 600 300" className="h-20 mx-auto transition-all duration-300 group-hover:scale-105">
                <defs>
                  <style>
                    {`.cls-1{fill:#231f20;}`}
                  </style>
                </defs>
                <rect className="cls-1" x="70" y="50" width="30" height="150" rx="15"/>
                <rect className="cls-1" x="110" y="50" width="30" height="150" rx="15"/>
                <rect className="cls-1" x="150" y="50" width="30" height="150" rx="15"/>
                <path className="cls-1" d="M70,190 Q85,210 100,190 L100,225 Q85,245 70,225 Z"/>
                <path className="cls-1" d="M110,190 Q125,210 140,190 L140,225 Q125,245 110,225 Z"/>
                <path className="cls-1" d="M150,190 Q165,210 180,190 L180,225 Q165,245 150,225 Z"/>
                <text x="220" y="80" fontFamily="serif" fontSize="35" fontWeight="bold" fill="#231f20">REGISTERED</text>
                <text x="220" y="125" fontFamily="serif" fontSize="45" fontWeight="bold" fill="#231f20">PIANO</text>
                <text x="220" y="170" fontFamily="serif" fontSize="45" fontWeight="bold" fill="#231f20">TECHNICIAN</text>
                <text x="520" y="165" fontFamily="serif" fontSize="20" fill="#231f20">®</text>
                <text x="220" y="220" fontFamily="serif" fontSize="25" fontWeight="bold" fill="#231f20">PIANO TECHNICIANS GUILD</text>
              </svg>
              <h3 className="text-xl font-bold text-[#B8860B] mt-4 transition-colors duration-300 group-hover:text-[#9A7B0A]">CERTIFIED PROFESSIONALS</h3>
              <p className="text-gray-600 mt-2">Registered Piano Technician (RPT)<br />Piano Technicians Guild Member</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Services Overview */}
      <section id="services" className="py-16 bg-[#faf8f6]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/tuning">
              <Card className="relative overflow-hidden h-80 group cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: "url('/images/piano-tuning-tools.jpg')" }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-40"></div>
                </div>
                <CardContent className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
                  <Badge className="w-fit mb-4 bg-white bg-opacity-20 transition-all duration-300 group-hover:bg-opacity-30">PIANO</Badge>
                  <h3 className="text-3xl font-bold mb-6 transition-transform duration-300 group-hover:translate-y-[-4px]">SERVICES</h3>
                  <Button variant="outline" className="w-fit text-white border-white hover:bg-white hover:text-black transition-all duration-300">
                    VIEW NOW
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/gallery">
              <Card className="relative overflow-hidden h-80 group cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: "url('/images/performance-ready.jpg')" }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-40"></div>
                </div>
                <CardContent className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
                  <Badge className="w-fit mb-4 bg-white bg-opacity-20 transition-all duration-300 group-hover:bg-opacity-30">PERFORMANCE</Badge>
                  <h3 className="text-3xl font-bold mb-6 transition-transform duration-300 group-hover:translate-y-[-4px]">READY</h3>
                  <Button variant="outline" className="w-fit text-white border-white hover:bg-white hover:text-black transition-all duration-300">
                    VIEW NOW
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Tuned to You Section with animation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="group">
              <p className="text-sm uppercase tracking-wide text-gray-600 mb-4">BOOK ONLINE NOW</p>
              <h2 className="text-4xl font-bold text-[#B8860B] mb-8 transition-colors duration-300 group-hover:text-[#9A7B0A]">Tuned to You</h2>
            </div>
            <div className="relative overflow-hidden rounded-lg group">
              <img
                src="/images/tuned-to-you.jpg"
                alt="Piano keys"
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Every Visit is Personal */}
      <section className="py-16 bg-[#c2a894]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-wide text-[#B8860B] mb-4">AT OUTSTANDING KEYS</p>
          <h2 className="text-4xl font-bold text-[#B8860B] mb-8">EVERY VISIT IS PERSONAL</h2>
          <p className="text-lg text-[#B8860B] leading-relaxed">
            At Outstanding Keys, every visit is personal. From the precision of our work to the way we treat you, our goal is simple: make you feel heard, helped, and completely at ease.
          </p>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://ext.same-assets.com/2605311649/2673521481.jpeg')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <blockquote className="text-2xl font-light italic leading-relaxed">
            "Craftsmanship begins where care and attention meet intention."<br />— Unknown
          </blockquote>
        </div>
      </section>

      {/* Enhanced Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#B8860B] mb-16">SERVICES</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services.map((service) => (
              <Link key={service.id} href={service.link}>
                <Card className="relative overflow-hidden h-60 group cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 group-hover:bg-opacity-30"></div>
                  </div>
                  <CardContent className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                    <Badge className="w-fit mb-2 bg-white bg-opacity-20 transition-all duration-300 group-hover:bg-opacity-30">{service.category}</Badge>
                    <h3 className="text-2xl font-bold mb-3 transition-transform duration-300 group-hover:translate-y-[-4px]">{service.title.replace('Piano ', '')}</h3>
                    <Button variant="outline" className="w-fit text-white border-white hover:bg-white hover:text-black text-sm transition-all duration-300">
                      LEARN MORE
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white px-8 py-3 text-lg underline transition-all duration-300 hover:scale-105 inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              BOOK NOW
            </a>
          </div>
        </div>
      </section>





      {/* FAQs Section */}
      <section className="py-16 bg-[#faf8f6]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-[#B8860B] mb-16">FAQS</h2>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white border rounded-lg px-6 transition-all duration-300 hover:shadow-md">
              <AccordionTrigger className="text-left font-medium hover:text-[#B8860B]">
                WHAT IS PIANO TUNING?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Piano tuning is the process of altering the pitch of the piano strings by either tightening or loosening the tuning pins.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white border rounded-lg px-6 transition-all duration-300 hover:shadow-md">
              <AccordionTrigger className="text-left font-medium hover:text-[#B8860B]">
                WHY DO I NEED TO HAVE MY PIANO TUNED?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                In order to have the most beautiful sound coming out of your piano, it must be periodically tuned, just like every other instrument. The main reason pianos go out of tune is weather and temperature related.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white border rounded-lg px-6 transition-all duration-300 hover:shadow-md">
              <AccordionTrigger className="text-left font-medium hover:text-[#B8860B]">
                HOW OFTEN SHOULD I TUNE MY PIANO?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Because a pianos tuning changes with the seasons, your piano will sound best if you have it tuned every season. Most of our clients tune their pianos every 6 months.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white border rounded-lg px-6 transition-all duration-300 hover:shadow-md">
              <AccordionTrigger className="text-left font-medium hover:text-[#B8860B]">
                WHAT CAN I DO TO HELP MY PIANO STAY IN TUNE?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                The biggest thing you can do is maintain a consistent temperature and humidity in the house, allowing for fluctuations of no more than 10 degrees.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-bold text-[#B8860B] italic">Satisfaction Guarantee:</h3>
              <p className="text-sm text-gray-600 italic">
                At Outstanding Keys, your satisfaction matters. If you run into any issues within 30 days of your tuning, just give us a call—we'll come back at no charge to make it right.
              </p>
              <p className="text-sm text-gray-600">2025 © Outstanding Keys</p>

              <div className="flex gap-4 pt-4">
                <div className="w-8 h-8 bg-gray-300 rounded hover:bg-gray-400 transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 bg-gray-300 rounded hover:bg-gray-400 transition-colors cursor-pointer"></div>
                <div className="w-8 h-8 bg-gray-300 rounded hover:bg-gray-400 transition-colors cursor-pointer"></div>
              </div>


            </div>

            <div className="space-y-3">
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/" className="hover:text-[#B8860B] transition-colors">Home page</Link></li>
                <li><a href="/services" className="hover:text-[#B8860B] transition-colors">Services</a></li>
                <li><a href="/gallery" className="hover:text-[#B8860B] transition-colors">Performances</a></li>
                <li><a href="/contact" className="hover:text-[#B8860B] transition-colors">Contact</a></li>
                <li>
                  <a
                    href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#B8860B] transition-colors text-left bg-transparent border-none shadow-none p-0 h-auto font-normal"
                  >
                    Book Online
                  </a>
                </li>

              </ul>
            </div>


          </div>

          <div className="text-center mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              <a href="#" className="hover:text-[#B8860B] transition-colors">Powered by Shopify</a>
            </p>
          </div>
        </div>
      </footer>



      <style jsx global>{`
        ${fontImports}

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        /* Outstanding Keys Brand Typography */
        h1, h2, h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .brand-subtitle {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        /* Enhanced button styling for Outstanding Keys */
        .outstanding-btn {
          background: linear-gradient(135deg, #B8860B 0%, #9A7B0A 100%);
          border: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(26, 54, 93, 0.3);
        }

        .outstanding-btn:hover {
          background: linear-gradient(135deg, #9A7B0A 0%, #4a7ba7 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(26, 54, 93, 0.4);
        }

        /* Premium card effects */
        .outstanding-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  )
}
