# 🚀 Developer Quick Reference

## Common Tasks & Code Snippets

### 🎨 Creating a New Page

```jsx
// src/app/your-page/page.js
"use client";

import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function YourPage() {
  return (
    <>
      <Section className="bg-light-gradient">
        <SectionHeader
          title="Page Title"
          subtitle="Page description goes here"
        />
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Your content */}
        </div>
      </Section>
    </>
  );
}
```

### ✨ Adding Animations

```jsx
import { motion } from "framer-motion";

// Fade in from bottom
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>

// Fade in on scroll (viewport)
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  viewport={{ once: true }}
>
  Content
</motion.div>

// Stagger children
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
>
  {items.map((item, i) => (
    <motion.div
      key={i}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {item}
    </motion.div>
  ))}
</motion.div>

// Hover effects
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive content
</motion.div>
```

### 🎨 Using Custom Colors

```jsx
// Solid colors
<div className="bg-wild-strawberry text-white">Pink</div>
<div className="bg-violet-twilight text-white">Purple</div>
<div className="bg-sea-green text-white">Green</div>

// Gradients
<div className="bg-gradient-to-r from-wild-strawberry to-violet-twilight">
  Two-color gradient
</div>

<div className="bg-gradient-to-br from-bubblegum-pink via-violet-twilight to-indigo">
  Three-color gradient
</div>

// Custom gradient classes
<div className="bg-light-gradient">Auto light/dark gradient</div>
<div className="bg-hero-gradient text-white">Hero gradient</div>

// Text gradients
<h1 className="bg-gradient-to-r from-wild-strawberry via-violet-twilight to-indigo bg-clip-text text-transparent">
  Gradient Text
</h1>
```

### 🧩 Component Examples

#### Button Usage
```jsx
import { Button } from "@/components/ui/button";

// Variants
<Button>Default</Button>
<Button variant="gradient">Gradient</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>

// With Link
<Button asChild>
  <Link href="/page">Go to Page</Link>
</Button>

// With Icon
import { ArrowRight } from "lucide-react";

<Button>
  Click Me
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>
```

#### Card Usage
```jsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// With gradient border
<Card className="border-2 border-transparent bg-gradient-to-r from-wild-strawberry to-violet-twilight">
  Gradient border card
</Card>

// Hover effects
<Card className="transition-all hover:shadow-xl hover:-translate-y-1">
  Hoverable card
</Card>
```

#### Icons
```jsx
import { Home, Users, Calendar, Heart, Mail, Phone, Menu, X } from "lucide-react";

<Home className="h-5 w-5" />
<Users className="h-6 w-6 text-primary" />
<Calendar className="h-4 w-4" />

// In buttons
<Button>
  <Mail className="mr-2 h-4 w-4" />
  Contact Us
</Button>
```

### 📱 Responsive Design

```jsx
// Responsive grid
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {/* Items */}
</div>

// Responsive text sizes
<h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
  Responsive Heading
</h1>

// Responsive spacing
<div className="p-4 md:p-6 lg:p-8">
  Content
</div>

// Hide/show on breakpoints
<div className="hidden md:block">Desktop only</div>
<div className="block md:hidden">Mobile only</div>

// Responsive flex
<div className="flex flex-col md:flex-row gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>
```

### 🌙 Dark Mode Specific Styles

```jsx
// Different styles for light/dark
<div className="bg-white dark:bg-gray-900">
  Auto-switching background
</div>

<p className="text-gray-900 dark:text-gray-100">
  Auto-switching text
</p>

// Dark mode gradients (handled automatically by custom classes)
<div className="bg-light-gradient">
  Auto light/dark gradient
</div>
```

### 🔧 Utility Functions

```jsx
import { cn } from "@/lib/utils";

// Merge classes conditionally
<div className={cn(
  "base-class",
  isActive && "active-class",
  isDisabled && "disabled-class"
)}>
  Content
</div>

// Multiple conditions
<button className={cn(
  "px-4 py-2 rounded",
  variant === "primary" && "bg-primary text-white",
  variant === "secondary" && "bg-secondary",
  size === "lg" && "text-lg px-6 py-3"
)}>
  Button
</button>
```

### 🌍 Using Translations (Future)

```jsx
import { useTranslation } from "next-intl";

export default function Page() {
  const t = useTranslation();
  
  return (
    <div>
      <h1>{t('hero.title')}</h1>
      <p>{t('hero.description')}</p>
    </div>
  );
}
```

### 📦 Fetching from CMS

```jsx
import { fetchContent, CONTENT_TYPES } from "@/services/cms/cms-service";

export default async function ProgramsPage() {
  const programs = await fetchContent(CONTENT_TYPES.PROGRAMS, {
    page: 1,
    pageSize: 10,
    filters: { status: 'active' }
  });
  
  return (
    <div>
      {programs.data.map(program => (
        <Card key={program.id}>
          <CardHeader>
            <CardTitle>{program.title}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
```

### 🎯 Common Layouts

#### Hero Section
```jsx
<section className="relative overflow-hidden bg-light-gradient py-20 md:py-32">
  <div className="container relative z-10 mx-auto px-4">
    <div className="mx-auto max-w-4xl text-center">
      <h1 className="mb-6 bg-gradient-to-r from-wild-strawberry via-violet-twilight to-indigo bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
        Hero Title
      </h1>
      <p className="mb-8 text-lg text-foreground/80 md:text-xl">
        Hero description
      </p>
      <div className="flex gap-4 justify-center">
        <Button variant="gradient" size="lg">Primary Action</Button>
        <Button variant="outline" size="lg">Secondary Action</Button>
      </div>
    </div>
  </div>
</section>
```

#### Features Grid
```jsx
<Section>
  <SectionHeader
    title="Features"
    subtitle="What we offer"
  />
  <div className="grid gap-8 md:grid-cols-3">
    {features.map((feature, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        viewport={{ once: true }}
      >
        <Card className="h-full">
          <CardHeader>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-wild-strawberry to-violet-twilight">
              <feature.Icon className="h-6 w-6 text-white" />
            </div>
            <CardTitle>{feature.title}</CardTitle>
            <CardDescription>{feature.description}</CardDescription>
          </CardHeader>
        </Card>
      </motion.div>
    ))}
  </div>
</Section>
```

#### Stats Section
```jsx
<section className="bg-hero-gradient py-20 text-white">
  <div className="container mx-auto px-4">
    <div className="grid gap-8 md:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-2 text-4xl font-bold md:text-5xl">
            {stat.value}
          </div>
          <div className="text-lg text-white/90">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
```

---

## 🎨 Color Reference

### Pink Palette
```
hot-fuchsia      #ff00ff  █████
wild-strawberry  #ff1493  █████
bubblegum-pink   #ff69b4  █████
petal-rouge      #ff85a2  █████
bubblegum-tint   #ffa6c9  █████
cotton-candy     #ffb7d5  █████
cherry-blossom   #ffc8dd  █████
pastel-pink      #ffd9e8  █████
cotton-rose      #ffe5f0  █████
soft-blush       #fff0f7  █████
```

### Blue/Purple Palette
```
frozen-lake      #4a90e2  █████
soft-periwinkle  #a8c5e5  █████
violet-twilight  #8b7fb8  █████
indigo           #6366f1  █████
dark-amethyst    #5b21b6  █████
```

### Green Palette
```
frosted-mint     #b8e6d5  █████
celadon          #ace1af  █████
mint-leaf        #98d8c8  █████
sea-green        #2e8b57  █████
dark-emerald     #064e3b  █████
pine-teal        #115e59  █████
evergreen        #014737  █████
```

---

## 📝 Best Practices

1. **Always use cn() for className merging**
2. **Prefer motion.div for animations**
3. **Use Section component for consistent spacing**
4. **Mobile-first: Start with mobile styles, add md:, lg: breakpoints**
5. **Accessibility: Add aria-labels, alt text, keyboard navigation**
6. **Performance: Use next/image for images, lazy load heavy components**
7. **Consistency: Follow existing patterns in the codebase**

---

*Happy Coding! 🚀*
