# Outstanding Keys - Professional Piano Services Website

A sophisticated, jazz-inspired website for Outstanding Keys, a professional piano technician service. Built with modern web technologies and featuring seamless Square booking integration.

## ✨ Features

### 🎹 Core Services
- **Piano Tuning & Maintenance** - Professional tuning services with scheduling
- **Piano Appraisals** - Comprehensive piano evaluation services
- **Strayhorn Assessment** - Innovative music assessment tool
- **Service Packages** - Customizable maintenance packages
- **Performance Preparation** - Concert and recital tuning

### 🔧 Technical Features
- **Square Booking Integration** - Seamless appointment scheduling
- **Responsive Design** - Mobile-first approach with elegant desktop experience
- **User Photo Gallery** - Carousel showcase with user-uploaded photos
- **Jazz-Inspired UI** - Sophisticated color scheme and typography
- **SEO Optimized** - Complete sitemap and meta optimization
- **Static Site Generation** - Lightning-fast performance

### 🎨 User Experience
- **Intuitive Navigation** - Clean, professional layout
- **Interactive Components** - Smooth animations and transitions
- **Contact Forms** - Multiple ways to get in touch
- **Service Details** - Comprehensive information about each service
- **About Section** - Professional background and expertise

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3.2
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React
- **Deployment**: Static export ready for Netlify/Vercel
- **Package Manager**: Bun (recommended) / npm

## 📦 Dependencies

### Core Dependencies
- `next` - React framework with SSG capabilities
- `react` & `react-dom` - UI library
- `typescript` - Type safety
- `tailwindcss` - Utility-first CSS framework

### UI Components
- `@radix-ui/*` - Accessible UI primitives
- `lucide-react` - Beautiful icons
- `class-variance-authority` - Component variants
- `tailwind-merge` - Utility merging
- `clsx` - Conditional classes

### Development Tools
- `@biomejs/biome` - Fast linter and formatter
- `eslint` - Code linting
- `postcss` - CSS processing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Bun (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Carl-cab/outstanding-keys-website.git
   cd outstanding-keys-website
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Run the development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

### Available Scripts

```bash
# Development server
bun dev

# Production build
bun run build

# Start production server
bun start

# Lint and type check
bun run lint

# Format code
bun run format
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── about/             # About page
│   ├── appraisals/        # Appraisal services
│   ├── contact/           # Contact information
│   ├── gallery/           # Photo gallery
│   ├── packages/          # Service packages
│   ├── services/          # Service overview
│   ├── tuning/            # Tuning services
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # SEO sitemap
│   └── robots.ts          # SEO robots.txt
├── components/
│   ├── ui/                # shadcn/ui components
│   └── CalendlyBooking.tsx # Square booking integration
└── lib/
    └── utils.ts           # Utility functions

public/
├── images/                # Static images
└── ...                    # Other static assets
```

## 🎨 Design System

### Color Palette
- **Primary**: Deep blues and jazz-inspired tones
- **Accent**: Gold highlights for premium feel
- **Background**: Sophisticated gradients and textures
- **Text**: High contrast for accessibility

### Typography
- **Headings**: Elegant serif fonts
- **Body**: Clean, readable sans-serif
- **Accents**: Script fonts for musical elements

## 🚀 Deployment

This project is configured for static export and can be deployed to any static hosting service.

### Netlify (Recommended)
1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - **Build command**: `bun install && bun run build`
   - **Publish directory**: `out`
   - **Node version**: 18

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Next.js configuration
3. Deploy with default settings

### Manual Deployment
1. Run `bun run build`
2. Upload the `out` directory to your hosting provider

## 🔧 Configuration

### Environment Variables
No environment variables are required for the basic functionality. The Square booking integration uses client-side widgets.

### Next.js Config
The project uses static export configuration optimized for deployment:
- Image optimization disabled for static export
- Trailing slashes enabled
- Custom output directory (`out`)

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large screens**: 1440px and up

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast ratios
- Screen reader compatibility

## 🔍 SEO Features

- Optimized meta tags
- Structured data markup
- XML sitemap generation
- Robots.txt configuration
- Image alt text
- Page performance optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary to Outstanding Keys Piano Services.

## 📞 Support

For questions about this website or Outstanding Keys services:
- **Website**: [Outstanding Keys Website]
- **Email**: Contact through website form
- **Phone**: Available on contact page

---

Built with ❤️ using Next.js and modern web technologies
