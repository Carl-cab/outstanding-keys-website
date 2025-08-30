'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Search, ArrowLeft, ChevronDown, Calendar, Clock, User, Phone, Mail, MessageSquare, CheckCircle } from "lucide-react"
import Link from "next/link"



// Types
type CalendarDay = {
  date: Date
  day: number
  month: number
  year: number
  dayName: string
  isAvailable: boolean
  availableSlots: string[]
}

// Add calendar and scheduling data
const availableTimeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
]

const generateCalendarDays = (): CalendarDay[] => {
  const today = new Date()
  const days: CalendarDay[] = []

  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)

    // Skip Sundays (day 0)
    if (date.getDay() !== 0) {
      days.push({
        date: date,
        day: date.getDate(),
        month: date.getMonth(),
        year: date.getFullYear(),
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        isAvailable: i > 0, // First day (today) is not available for booking
        availableSlots: availableTimeSlots.filter((_, index) => Math.random() > 0.3) // Random available slots
      })
    }
  }

  return days
}

const services = [
  {
    id: 'tuning',
    title: 'Piano Tuning',
    category: 'PROFESSIONAL',
    image: 'https://i.imgur.com/tgqcDiW.jpg',
    description: 'Professional piano tuning services to keep your instrument sounding perfect. Our certified technicians use precision tools and traditional techniques.',
    fullDescription: 'Piano tuning is essential for maintaining the beautiful sound and proper function of your instrument. Our experienced technicians provide comprehensive tuning services using both traditional methods and modern precision tools. We ensure every string is perfectly pitched to create the harmonious sound your piano was designed to produce.',
    features: [
      'Standard A440 Tuning',
      'Pitch Correction & Stability',
      'Fine Tuning Adjustments',
      'Seasonal Maintenance',
      'String Tension Optimization',
      'Temperament Setting'
    ],
    price: 'Starting at $150',
    duration: '1-2 hours',
    frequency: 'Every 6 months recommended'
  },
  {
    id: 'appraisal',
    title: 'Piano Appraisal',
    category: 'VALUATION',
    image: 'https://i.imgur.com/qh8UY8n.jpg',
    description: 'Professional piano appraisal services for insurance, estate, or resale purposes. Get accurate valuations from our certified appraisers.',
    fullDescription: 'Our certified piano appraisers provide detailed, professional valuations for insurance claims, estate planning, divorce proceedings, or resale purposes. We evaluate the instrument\'s condition, age, manufacturer, model, and current market value to provide you with a comprehensive appraisal report.',
    features: [
      'Insurance Appraisals',
      'Estate Valuations',
      'Resale Assessments',
      'Detailed Written Reports',
      'Market Value Analysis',
      'Condition Documentation'
    ],
    price: 'Starting at $200',
    duration: '1-3 hours',
    frequency: 'As needed for insurance/legal purposes'
  },
  {
    id: 'packages',
    title: 'Service Packages',
    category: 'COMPREHENSIVE',
    image: 'https://i.imgur.com/Dw4qyrE.jpg',
    description: 'Comprehensive service packages combining multiple services for complete piano care and maintenance at discounted rates.',
    fullDescription: 'Our service packages are designed to provide comprehensive care for your piano while offering significant savings. These packages combine our most popular services including tuning, cleaning, basic repairs, and seasonal maintenance to keep your piano in optimal condition year-round.',
    features: [
      'Annual Maintenance Plans',
      'Seasonal Tuning Programs',
      'Complete Cleaning Services',
      'Priority Booking Access',
      'Discounted Service Rates',
      'Preventive Care Scheduling'
    ],
    price: 'Starting at $300/year',
    duration: 'Multiple visits',
    frequency: 'Customized schedule'
  }
]

export default function ServicesPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [calendarDays, setCalendarDays] = useState(generateCalendarDays())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("")
  const [bookingStep, setBookingStep] = useState(1) // 1: Service, 2: Date/Time, 3: Details, 4: Confirmation
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: '',
    address: '',
    pianoType: '',
    preferredContact: 'phone'
  })

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (bookingStep < 4) {
      setBookingStep(bookingStep + 1)
    } else {
      // Final submission
      alert('Booking request submitted! We will contact you shortly to confirm your appointment.')
      setIsBookingOpen(false)
      resetBookingForm()
    }
  }

  const resetBookingForm = () => {
    setBookingStep(1)
    setSelectedDate(null)
    setSelectedTimeSlot("")
    setBookingForm({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: '',
      address: '',
      pianoType: '',
      preferredContact: 'phone'
    })
  }

  const handleDateSelect = (day: CalendarDay) => {
    setSelectedDate(day.date)
    setBookingForm(prev => ({
      ...prev,
      date: day.date.toLocaleDateString('en-US')
    }))
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTimeSlot(time)
    setBookingForm(prev => ({ ...prev, time }))
  }

  const getStepContent = () => {
    switch (bookingStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-[#B8860B] mb-2">Select Your Service</h3>
              <p className="text-gray-600">Choose the service you need for your piano</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {[
                { id: 'tuning', name: 'Piano Tuning', price: 'Starting at $150', desc: 'Professional tuning service' },
                { id: 'appraisal', name: 'Piano Appraisal', price: 'Starting at $200', desc: 'Professional valuation service' },
                { id: 'packages', name: 'Service Package', price: 'Starting at $300/year', desc: 'Comprehensive care package' }
              ].map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all duration-300 ${
                    bookingForm.service === service.id
                      ? 'ring-2 ring-[#B8860B] bg-blue-50'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setBookingForm(prev => ({ ...prev, service: service.id }))}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-[#B8860B]">{service.name}</h4>
                      <span className="text-sm font-medium text-green-600">{service.price}</span>
                    </div>
                    <p className="text-sm text-gray-600">{service.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-[#B8860B] mb-2">Select Date & Time</h3>
              <p className="text-gray-600">Choose your preferred appointment date and time</p>
            </div>

            {/* Calendar */}
            <div>
              <h4 className="font-medium text-[#B8860B] mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Available Dates
              </h4>
              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="font-medium text-gray-500 py-2">{day}</div>
                ))}
                {calendarDays.slice(0, 21).map((day, index) => (
                  <Button
                    key={index}
                    variant={selectedDate?.getTime() === day.date.getTime() ? "default" : "outline"}
                    size="sm"
                    className={`h-10 p-0 ${
                      !day.isAvailable
                        ? 'opacity-50 cursor-not-allowed'
                        : selectedDate?.getTime() === day.date.getTime()
                        ? 'bg-[#B8860B] hover:bg-[#9A7B0A]'
                        : 'hover:bg-blue-50'
                    }`}
                    disabled={!day.isAvailable}
                    onClick={() => handleDateSelect(day)}
                  >
                    <div>
                      <div className="text-xs">{day.dayName}</div>
                      <div>{day.day}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Time Slots */}
            {selectedDate && (
              <div>
                <h4 className="font-medium text-[#B8860B] mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Available Times
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {availableTimeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTimeSlot === time ? "default" : "outline"}
                      size="sm"
                      className={
                        selectedTimeSlot === time
                          ? 'bg-[#B8860B] hover:bg-[#9A7B0A]'
                          : 'hover:bg-blue-50'
                      }
                      onClick={() => handleTimeSelect(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-[#B8860B] mb-2">Your Details</h3>
              <p className="text-gray-600">Please provide your contact information</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Name *
                </Label>
                <Input
                  id="name"
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                value={bookingForm.email}
                onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div>
              <Label htmlFor="address">Service Address *</Label>
              <Input
                id="address"
                value={bookingForm.address}
                onChange={(e) => setBookingForm(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Where is your piano located?"
                required
              />
            </div>

            <div>
              <Label htmlFor="pianoType">Piano Type</Label>
              <Select value={bookingForm.pianoType} onValueChange={(value) => setBookingForm(prev => ({ ...prev, pianoType: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your piano type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upright">Upright Piano</SelectItem>
                  <SelectItem value="grand">Grand Piano</SelectItem>
                  <SelectItem value="baby-grand">Baby Grand</SelectItem>
                  <SelectItem value="digital">Digital Piano</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="message" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Additional Details
              </Label>
              <Textarea
                id="message"
                value={bookingForm.message}
                onChange={(e) => setBookingForm(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Any specific concerns or requests?"
                rows={3}
              />
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#B8860B] mb-2">Confirm Your Booking</h3>
              <p className="text-gray-600">Please review your appointment details</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Service:</span>
                  <p className="text-[#B8860B] capitalize">{bookingForm.service.replace('-', ' ')}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Date & Time:</span>
                  <p className="text-[#B8860B]">{bookingForm.date} at {bookingForm.time}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Contact:</span>
                  <p className="text-[#B8860B]">{bookingForm.name}</p>
                  <p className="text-gray-600">{bookingForm.phone}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Location:</span>
                  <p className="text-[#B8860B]">{bookingForm.address}</p>
                </div>
              </div>

              {bookingForm.pianoType && (
                <div>
                  <span className="font-medium text-gray-700">Piano Type:</span>
                  <p className="text-[#B8860B] capitalize">{bookingForm.pianoType.replace('-', ' ')}</p>
                </div>
              )}

              {bookingForm.message && (
                <div>
                  <span className="font-medium text-gray-700">Special Requests:</span>
                  <p className="text-gray-600">{bookingForm.message}</p>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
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
                <Link href="/" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Home</Link>
                <Link href="/services" className="block py-2 text-lg text-[#B8860B] font-semibold">Services</Link>
                <Link href="/gallery" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Performances</Link>
                <Link href="/contact" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">Contact</Link>
                <Link href="/about" className="block py-2 text-lg hover:text-[#B8860B] transition-colors">About Us</Link>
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
                  <Link href="/packages" className="w-full">Service Packages</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/gallery" className="text-gray-600 hover:text-[#B8860B] transition-colors">Performances</Link>

            <Link href="/contact" className="text-gray-600 hover:text-[#B8860B] transition-colors">Contact</Link>

            <Link href="/about" className="text-gray-600 hover:text-[#B8860B] transition-colors">About Us</Link>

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

      {/* Enhanced Booking Modal */}
      <Dialog open={isBookingOpen} onOpenChange={(open) => {
        setIsBookingOpen(open)
        if (!open) resetBookingForm()
      }}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#B8860B] flex items-center gap-2">
              <Calendar className="w-6 h-6" />
              {bookingStep === 4 ? 'Confirm Booking' : 'Book Your Service'}
            </DialogTitle>

            {/* Progress indicator */}
            <div className="flex items-center justify-center mt-4 space-x-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= bookingStep
                      ? 'bg-[#B8860B] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-2">
              <span className="text-sm text-gray-600">
                Step {bookingStep} of 4
              </span>
            </div>
          </DialogHeader>

          <form onSubmit={handleBookingSubmit} className="mt-6">
            {getStepContent()}

            <div className="flex justify-between mt-8 pt-6 border-t">
              {bookingStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setBookingStep(bookingStep - 1)}
                >
                  Previous
                </Button>
              )}

              <Button
                type="submit"
                className="bg-[#B8860B] hover:bg-[#9A7B0A] text-white ml-auto"
                disabled={
                  (bookingStep === 1 && !bookingForm.service) ||
                  (bookingStep === 2 && (!selectedDate || !selectedTimeSlot)) ||
                  (bookingStep === 3 && (!bookingForm.name || !bookingForm.email || !bookingForm.phone || !bookingForm.address))
                }
              >
                {bookingStep === 4 ? 'Confirm Booking' : 'Next'}
              </Button>
            </div>
          </form>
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
            <h1 className="text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>Our Services</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Professional piano care services designed to keep your instrument in perfect condition
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-20">
                <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Image */}
                    <div className={`relative h-96 lg:h-auto ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${service.image}')` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/20"></div>
                      </div>
                      <div className="absolute top-6 left-6">
                        <Badge className="bg-[#B8860B] text-white px-4 py-2">
                          {service.category}
                        </Badge>
                      </div>
                    </div>

                    {/* Content */}
                    <CardContent className={`p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <h2 className="text-4xl font-bold text-[#B8860B] mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
                        {service.title}
                      </h2>

                      <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                        {service.fullDescription}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-[#B8860B] rounded-full flex-shrink-0"></div>
                            <span className="text-sm text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-[#B8860B] mb-1">Pricing</h4>
                          <p className="text-sm text-gray-600">{service.price}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#B8860B] mb-1">Duration</h4>
                          <p className="text-sm text-gray-600">{service.duration}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#B8860B] mb-1">Frequency</h4>
                          <p className="text-sm text-gray-600">{service.frequency}</p>
                        </div>
                      </div>

                      <a
                        href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full lg:w-auto bg-[#B8860B] hover:bg-[#9A7B0A] text-white px-8 py-3 text-lg inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                      >
                        Book {service.title}
                      </a>
                    </CardContent>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#B8860B]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
            Ready to Care for Your Piano?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Our expert technicians are ready to provide outstanding care for your instrument
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://book.squareup.com/appointments/9jxs6deykgstof/location/LBJ2MHMN10V52"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#B8860B] hover:bg-gray-100 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center whitespace-nowrap rounded-md ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Book Service Now
            </a>
            <Link href="/#contact">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#B8860B] px-8 py-3 text-lg">
                Contact Us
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
