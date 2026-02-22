# Huffaadh Connect Uganda (HCU) - Front-End

A stunning, mobile-first, enterprise-grade Next.js 16 website for Huffaadh Connect Uganda - empowering people who have memorized the Qur'an across Uganda.

## 🎨 Features

### ✨ Design & UX
- **Mobile-First Responsive Design** - Optimized for all devices
- **Dark/Light Mode** - Automatic theme switching with manual toggle
- **Stunning Animations** - Powered by Framer Motion
- **Custom Color Palette** - Beautiful pink, blue/purple, and green shades
- **Gradient Backgrounds** - Dynamic gradients for light and dark modes
- **Smooth Transitions** - Polished UI interactions throughout

### 🧭 Navigation
- **Desktop Header** - Full navigation bar with active state indicators
- **Mobile Bottom Navigation** - Easy thumb-friendly navigation
- **App Drawer** - Slide-in menu for additional links
- **Theme Toggle** - Quick access to dark/light mode switching

### 🌍 Internationalization
- **Multi-Language Support** - English, Arabic (RTL), Turkish
- **Translation Files** - JSON-based translation system
- **RTL Support** - Proper right-to-left layout for Arabic

### 📦 Content Management
- **CMS Integration Ready** - Prepared for Strapi, Contentful, or Sanity
- **Dynamic Content** - Service layer for all content operations
- **Content Types** - Programs, Events, Stories, Media, Huffaadh, Donations

### 🤖 AI Integration
- **Xhenvolt AI Chat** - AI-powered assistant with HCU knowledge base
- **Preloaded Knowledge** - Organization info, programs, FAQ
- **Chat Services** - Message handling, suggestions, history

### 🎯 Key Pages
- **Home** - Hero section with animations, features, stats, CTA
- **About** - Organization mission, vision, team
- **Programs** - Qur'an revision, skills training, workshops
- **Events** - Webinars, conferences, community gatherings
- **Media** - Photos, videos, stories, testimonials
- **Donate** - Fundraising campaigns and donation options
- **Contact** - Get in touch form and information

## 🚀 Tech Stack

- **Framework:** Next.js 16 (JavaScript, no TypeScript)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Components:** Radix UI primitives
- **Theme:** next-themes
- **Utilities:** clsx, tailwind-merge, class-variance-authority

## 📁 Project Structure

```
src/
├── app/                      # Next.js app directory
│   ├── layout.js            # Root layout with theme provider
│   ├── page.js              # Homepage with animations
│   ├── about/               # About page
│   ├── programs/            # Programs page
│   ├── events/              # Events page
│   ├── media/               # Media gallery page
│   ├── donate/              # Donation page
│   └── contact/             # Contact page
│
├── components/              # React components
│   ├── layout/             # Layout components
│   │   ├── main-layout.jsx        # Main wrapper layout
│   │   ├── desktop-header.jsx     # Desktop navigation header
│   │   ├── mobile-bottom-nav.jsx  # Mobile bottom navigation
│   │   └── app-drawer.jsx         # Slide-in app drawer
│   ├── ui/                 # Reusable UI components
│   │   ├── button.jsx             # Button with variants
│   │   ├── card.jsx               # Card components
│   │   └── theme-toggle.jsx       # Dark/light mode toggle
│   └── providers/          # Context providers
│       └── theme-provider.jsx     # Theme provider wrapper
│
├── services/               # Service layer
│   ├── cms/               # CMS integration
│   │   ├── cms-service.js        # CMS operations
│   │   └── cms-config.js         # CMS configuration
│   └── ai-chat/           # AI Chat integration
│       └── xhenvolt-ai.js        # Xhenvolt AI service
│
├── i18n/                  # Internationalization
│   ├── config.js          # i18n configuration
│   └── translations/      # Translation files
│       ├── en.json       # English
│       ├── ar.json       # Arabic
│       └── tr.json       # Turkish
│
├── lib/                   # Utility functions
│   └── utils.js          # Helper utilities (cn, etc.)
│
└── globals.css           # Global styles & Tailwind config

database/                  # Database schema
├── schema.sql            # Complete SQL schema
└── ERD_DESCRIPTION.md    # Entity relationship documentation
```

## 🎨 Custom Color Palette

### Pink Shades
- `hot-fuchsia` - #ff00ff
- `wild-strawberry` - #ff1493
- `bubblegum-pink` - #ff69b4
- `petal-rouge` - #ff85a2
- `bubblegum-tint` - #ffa6c9
- `cotton-candy` - #ffb7d5
- `cherry-blossom` - #ffc8dd
- `pastel-pink` - #ffd9e8
- `cotton-rose` - #ffe5f0
- `soft-blush` - #fff0f7

### Blue/Purple Shades
- `frozen-lake` - #4a90e2
- `soft-periwinkle` - #a8c5e5
- `violet-twilight` - #8b7fb8
- `indigo` - #6366f1
- `dark-amethyst` - #5b21b6

### Green Shades
- `frosted-mint` - #b8e6d5
- `celadon` - #ace1af
- `mint-leaf` - #98d8c8
- `sea-green` - #2e8b57
- `dark-emerald` - #064e3b
- `pine-teal` - #115e59
- `evergreen` - #014737

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
npm start
```

## 🌐 Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
# CMS Configuration
NEXT_PUBLIC_CMS_PROVIDER=strapi
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337/api
STRAPI_API_TOKEN=your_token_here

# Or Contentful
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token

# Or Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# Xhenvolt AI
NEXT_PUBLIC_XHENVOLT_AI_API_KEY=your_api_key
XHENVOLT_AI_ENDPOINT=https://api.xhenvolt.ai
```

## 🎯 Usage Examples

### Using the Button Component
```jsx
import { Button } from "@/components/ui/button";

<Button variant="gradient" size="lg">
  Click Me
</Button>
```

### Using the Card Component
```jsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

### Adding Animations
```jsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Animated content
</motion.div>
```

### Using Custom Colors
```jsx
<div className="bg-gradient-to-r from-wild-strawberry to-violet-twilight">
  Gradient background
</div>

<button className="bg-sea-green text-white">
  Green button
</button>
```

## 📝 CMS Integration (Future)

The project is ready for CMS integration. To connect:

1. Choose your CMS provider (Strapi, Contentful, Sanity)
2. Update `src/services/cms/cms-config.js`
3. Implement API calls in `src/services/cms/cms-service.js`
4. Use the service in your pages:

```jsx
import { fetchContent, CONTENT_TYPES } from "@/services/cms/cms-service";

const programs = await fetchContent(CONTENT_TYPES.PROGRAMS);
```

## 🤖 AI Chat Integration (Future)

To integrate Xhenvolt AI:

1. Get your API key from Xhenvolt AI
2. Add to environment variables
3. Implement the chat UI component
4. Use the AI service:

```jsx
import { sendChatMessage } from "@/services/ai-chat/xhenvolt-ai";

const response = await sendChatMessage("Tell me about HCU programs");
```

## 🌍 Adding Translations

To add or edit translations:

1. Edit files in `src/i18n/translations/`
2. Follow the existing JSON structure
3. Use translation keys in components

## 🎨 Customizing Theme

Edit `src/app/globals.css` to customize:
- Color variables
- Gradient definitions
- Font settings
- Spacing and sizing

## 📱 Mobile-First Approach

All components are designed mobile-first:
- Bottom navigation appears on small screens
- Responsive breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- Touch-friendly interactive elements
- Optimized performance for mobile devices

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG standards
- Focus indicators on all interactive elements

## 🚀 Performance Optimization

- Next.js automatic code splitting
- Image optimization with next/image
- CSS-in-JS with Tailwind JIT
- Lazy loading for components
- Optimized font loading

## 📄 License

© 2025 Huffaadh Connect Uganda. All rights reserved.

## 🤝 Contributing

This is an internal project for Huffaadh Connect Uganda. For questions or support, contact the development team.

## 📞 Support

For technical issues or questions:
- Email: dev@huffaadhconnect.ug
- Documentation: [Project Wiki](#)

---

**Built with ❤️ for Huffaadh Connect Uganda**
