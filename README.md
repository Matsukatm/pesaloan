# Pesa Plas - Digital Loan Platform

A comprehensive, pixel-perfect loan system built with modern web technologies. This application provides a seamless 6-step loan application funnel with real-time calculations, animations, and responsive design.

## 🚀 Live Demo

[View Live Application](https://pesaloan.vercel.app) *(Deployment URL - update after deployment)*

## 📋 System Overview

### 🎯 Core Functionality

**Multi-Step Loan Funnel (0-6 Step System)**
- **Step 0**: Landing page with hero section, horizontal loan cards, and video tutorial
- **Step 1**: Information collection with comprehensive validation
- **Step 2**: Loan qualification with real-time calculations (7.85% monthly interest)
- **Step 3**: Final verification with M-PESA details
- **Step 4**: "Done!" screen with withdrawal fee information (KES 250)
- **Step 5**: STK push simulation (always fails after 2 seconds as per requirements)
- **Step 6**: Application completion with summary

**Key Features**
- ✅ Real-time loan calculations with 7.85% monthly interest rate
- ✅ Comprehensive form validation with regex patterns
- ✅ STK push simulation with failure behavior
- ✅ Responsive design for all devices
- ✅ Smooth animations with Framer Motion
- ✅ Professional UI with consistent theming

## 🛠 Tech Stack

### Frontend Framework
- **Next.js 16.1.6** - React framework with App Router
- **React 19.2.3** - UI library with functional components
- **TypeScript 5** - Type-safe development

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion 12.34.0** - Animation library
- **Responsive Design** - Mobile-first approach

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Turbopack** - Fast development bundler

## 🏗 Architecture

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main application
├── components/             # Reusable UI components
│   ├── Navbar.tsx          # Navigation header
│   ├── Footer.tsx          # Footer component
│   ├── LandingPage.tsx     # Landing page (Step 0)
│   ├── StepWrapper.tsx     # Animation wrapper
│   └── steps/              # Funnel steps (1-6)
│       ├── Step1.tsx       # Information collection
│       ├── Step2.tsx       # Loan qualification
│       ├── Step3.tsx       # Final verification
│       ├── Step4.tsx       # Done! screen
│       ├── Step5.tsx       # STK push
│       └── Step6.tsx       # Completion
├── utils/                  # Utility functions
│   └── CalculationEngine.ts # Loan calculations
└── types/                  # TypeScript interfaces
    └── loan.ts             # Type definitions
```

### State Management
- **Centralized State**: Single `currentStep` state (0-6) manages entire funnel
- **Form Data**: Consolidated `UserFormData` object persists across steps
- **Validation**: Real-time validation with error handling
- **Navigation**: Smooth transitions with Framer Motion

## 💼 Business Logic

### Loan Calculation Engine
```typescript
// 7.85% monthly interest rate as specified
const monthlyInterestRate = 0.0785;
const totalInterest = amount * monthlyInterestRate * duration;
const totalRepayment = amount + totalInterest;
const monthlyInstallment = totalRepayment / duration;
```

### Validation Rules
- **Phone**: `/^07\d{8}$/` (Kenyan format)
- **Email**: Standard email regex validation
- **ID Number**: Minimum 5 characters
- **Loan Amount**: Minimum KES 15,000
- **Required Fields**: All mandatory fields enforced

### STK Push Behavior
- **Always fails** after 2 seconds (as per requirements)
- **Loading states** with proper UI feedback
- **Retry functionality** for failed attempts

## 🎨 UI/UX Features

### Design System
- **Primary Color**: Green (#28a745) for all CTAs
- **Background**: Light cyan/slate (#f1f5f9) gradient
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent Tailwind spacing classes

### Visual Elements
- **Glowing Icons**: Purple (Unsecured), Amber (Business), Red (Salary)
- **Card Layout**: Horizontal arrangement on desktop, vertical on mobile
- **Animations**: Slide transitions between steps
- **Hover Effects**: Interactive feedback on all buttons

### Responsive Breakpoints
- **Mobile**: < 768px - Stacked layout
- **Tablet**: 768px - 1024px - Adjusted layouts
- **Desktop**: > 1024px - Full horizontal layouts

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation
```bash
# Clone the repository
git clone https://github.com/Matsukatm/pesaloan.git
cd pesaloan

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables
Create `.env.local` for environment-specific configurations:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📱 Features Deep Dive

### Landing Page (Step 0)
- **Hero Section**: Compelling headline with call-to-action
- **Loan Cards**: Horizontal layout with glowing neon icons
- **Video Section**: Mock YouTube player with tutorial content
- **Responsive**: Adapts to all screen sizes

### Information Collection (Step 1)
- **Multi-column Forms**: 3-column name layout, 2-column for other fields
- **Real-time Validation**: Immediate feedback on user input
- **Radio Buttons**: Outstanding loan status selection
- **Dropdowns**: Loan type and duration selection

### Loan Qualification (Step 2)
- **Congratulations Message**: Positive user feedback
- **Personal Summary**: Display of submitted information
- **Loan Breakdown**: Detailed calculation with KES formatting
- **Currency Formatting**: Kenyan Shilling display

### STK Push (Step 5)
- **Status Management**: pending → processing → failed states
- **2-Second Timer**: Always fails as specified
- **Retry Logic**: Users can retry failed attempts
- **Error Handling**: Graceful failure states

## 🔍 Testing & Quality

### Code Quality
- **TypeScript**: Full type safety with proper interfaces
- **ESLint**: Consistent code formatting and rules
- **Component Structure**: Clean, reusable components
- **No Console Logs**: Production-ready code

### Validation Testing
- **Form Validation**: All required fields enforced
- **Phone Format**: Kenyan phone number validation
- **Email Format**: Standard email validation
- **Minimum Amount**: KES 15,000 minimum enforced

### Responsive Testing
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Vercel Deployment (Recommended)
1. Connect GitHub repository to Vercel
2. Automatic deployment on push to main
3. Custom domain configuration available

### Environment Setup
- **Node Version**: 18.x or higher
- **Platform**: Linux, macOS, Windows
- **Browser Support**: Modern browsers with ES2017+ support

## 📊 Performance

### Optimization
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **Bundle Size**: Optimized production builds
- **Loading**: Fast initial page loads

### Analytics
- **Core Web Vitals**: Optimized for performance
- **SEO**: Meta tags and structured data
- **Accessibility**: Semantic HTML and ARIA labels

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch
3. Make changes with proper testing
4. Submit pull request with description

### Code Standards
- Use TypeScript for all new code
- Follow ESLint configuration
- Write meaningful commit messages
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or support:
- **GitHub Issues**: [Create an issue](https://github.com/Matsukatm/pesaloan/issues)
- **Email**: support@pesaplas.co.ke
- **Phone**: 0800-123-456

---

**© 2026 Hela-kash LTD | All Rights Reserved**
