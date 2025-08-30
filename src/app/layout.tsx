import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Outstanding Keys - Professional Piano Services | Tuning, Repair & Restoration",
    template: "%s | Outstanding Keys"
  },
  description: "Outstanding Keys provides professional piano services including tuning, repair, restoration, and appraisal. Serving customers with 25+ years of experience. Book online today!",
  keywords: ["piano tuning", "piano repair", "piano restoration", "piano appraisal", "piano services", "piano technician", "piano maintenance", "Outstanding Keys"],
  authors: [{ name: "Outstanding Keys Piano Services" }],
  creator: "Outstanding Keys",
  publisher: "Outstanding Keys",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://same-fiilw7plfdm-latest.netlify.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://same-fiilw7plfdm-latest.netlify.app',
    siteName: 'Outstanding Keys',
    title: 'Outstanding Keys - Professional Piano Services',
    description: 'Professional piano tuning, repair, restoration, and appraisal services with 25+ years of experience. Quality guaranteed by background-checked technicians.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Outstanding Keys Piano Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Outstanding Keys - Professional Piano Services',
    description: 'Professional piano tuning, repair, restoration, and appraisal services with 25+ years of experience.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://same-fiilw7plfdm-latest.netlify.app",
  "name": "Outstanding Keys Piano Services",
  "alternateName": "Outstanding Keys",
  "description": "Professional piano services including tuning, repair, restoration, and appraisal with 25+ years of experience.",
  "url": "https://same-fiilw7plfdm-latest.netlify.app",
  "telephone": "(555) 123-KEYS",
  "email": "info@outstandingkeys.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Music Row",
    "addressLocality": "Piano City",
    "addressRegion": "PC",
    "postalCode": "12345",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "40.7127837",
    "longitude": "-74.0059413"
  },
  "openingHours": [
    "Mo-Fr 08:00-18:00",
    "Sa 09:00-16:00"
  ],
  "sameAs": [
    "https://www.facebook.com/outstandingkeys",
    "https://www.instagram.com/outstandingkeys",
    "https://www.linkedin.com/company/outstanding-keys"
  ],
  "founder": {
    "@type": "Person",
    "name": "John Smith"
  },
  "foundingDate": "1995",
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": "40.7127837",
      "longitude": "-74.0059413"
    },
    "geoRadius": "50000"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Piano Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Piano Tuning",
          "description": "Professional piano tuning services to keep your instrument sounding perfect.",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Outstanding Keys Piano Services"
          }
        },
        "price": "150",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": "150",
          "priceCurrency": "USD",
          "valueAddedTaxIncluded": "false"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Piano Appraisal",
          "description": "Professional piano appraisal services for insurance, estate, or resale purposes.",
          "provider": {
            "@type": "LocalBusiness",
            "name": "Outstanding Keys Piano Services"
          }
        },
        "price": "200",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": "200",
          "priceCurrency": "USD",
          "valueAddedTaxIncluded": "false"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "700",
    "bestRating": "5",
    "worstRating": "1"
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "B. Schultz"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "reviewBody": "Great, friendly, professional, and thorough service. Great communication. I trust them with our piano."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "R. King"
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "reviewBody": "I have done business with Outstanding Keys for years. They are very professional and knowledgable. Great customer service!"
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="canonical" href="https://same-fiilw7plfdm-latest.netlify.app" />
        <meta name="theme-color" content="#1a365d" />
        <meta name="msapplication-TileColor" content="#1a365d" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
