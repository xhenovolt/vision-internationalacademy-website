"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Image as ImageIcon,
  Video,
  BookOpen,
  Users,
  X,
  Play,
  Calendar,
  Tag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MOCK_MEDIA_HERO,
  MOCK_MEDIA_GALLERY,
  MOCK_FEATURED_STORY,
  MOCK_MEDIA_CATEGORIES,
  MOCK_MEDIA_CTA,
  MOCK_MEDIA_STATS,
} from "@/lib/mock-data-media";

// Icon mapping
const iconMap = {
  image: ImageIcon,
  video: Video,
  "book-open": BookOpen,
  users: Users,
};

/**
 * Hero Section
 */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-100 via-vision-100 to-vision-50 py-20 dark:from-secondary-900 dark:via-secondary-800 dark:to-background md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={MOCK_MEDIA_HERO.imageUrl}
          alt="Vision International School Media"
          fill
          className="object-cover opacity-10 dark:opacity-5"
          priority
        />
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-vision-700/20 to-vision-800/20 blur-3xl"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="mb-6 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-5xl font-extrabold leading-tight text-transparent md:text-6xl lg:text-7xl">
            {MOCK_MEDIA_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_MEDIA_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_MEDIA_HERO.description}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_MEDIA_STATS.map((stat, index) => {
              const Icon = iconMap[stat.icon];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  className="rounded-2xl border-2 border-primary/20 bg-background/60 p-6 backdrop-blur-md"
                >
                  <Icon className="mx-auto mb-2 h-8 w-8 text-primary" />
                  <div className="mb-1 bg-gradient-to-r from-vision-700 to-vision-800 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground md:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Media Gallery Section with Lightbox
 */
function MediaGallerySection() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [selectedMedia, setSelectedMedia] = React.useState(null);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const filteredGallery =
    selectedCategory === "all"
      ? MOCK_MEDIA_GALLERY
      : MOCK_MEDIA_GALLERY.filter((item) => item.type === selectedCategory);

  const openLightbox = (media) => {
    setSelectedMedia(media);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setTimeout(() => setSelectedMedia(null), 300);
  };

  const navigateMedia = (direction) => {
    const currentIndex = filteredGallery.findIndex((m) => m.id === selectedMedia.id);
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % filteredGallery.length
        : (currentIndex - 1 + filteredGallery.length) % filteredGallery.length;
    setSelectedMedia(filteredGallery[newIndex]);
  };

  return (
    <>
      <section className="relative py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
              Media Gallery
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              Explore our collection of inspiring moments
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-wrap justify-center gap-3"
          >
            {MOCK_MEDIA_CATEGORIES.map((category) => {
              const Icon = category.value === "photo" ? ImageIcon : category.value === "video" ? Video : Tag;
              return (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`transition-all hover:scale-105 ${
                    selectedCategory === category.value
                      ? "bg-gradient-to-r from-vision-600 to-vision-700 text-white"
                      : ""
                  }`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {category.name}
                </Button>
              );
            })}
          </motion.div>

          {/* Gallery Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Card
                    className="group cursor-pointer overflow-hidden border-2 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-2xl"
                    onClick={() => openLightbox(item)}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-110"
                      />
                      {item.type === "video" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all group-hover:scale-110">
                            <Play className="h-8 w-8 text-primary" fill="currentColor" />
                          </div>
                        </div>
                      )}
                      <div className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                        {item.type === "video" ? (
                          <span className="flex items-center gap-1">
                            <Video className="h-3 w-3" />
                            Video
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <ImageIcon className="h-3 w-3" />
                            Photo
                          </span>
                        )}
                      </div>
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="line-clamp-2 text-base">{item.title}</CardTitle>
                      <CardDescription className="line-clamp-1 text-xs">
                        {item.category}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl p-0">
          {selectedMedia && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-4 z-50 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={closeLightbox}
              >
                <X className="h-5 w-5" />
              </Button>

              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={() => navigateMedia("prev")}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm"
                onClick={() => navigateMedia("next")}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              <div className="relative">
                {selectedMedia.type === "video" ? (
                  <div className="aspect-video">
                    <iframe
                      src={selectedMedia.videoUrl}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={selectedMedia.imageUrl}
                      alt={selectedMedia.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="p-6">
                <DialogHeader>
                  <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Tag className="h-4 w-4" />
                    <span>{selectedMedia.category}</span>
                    <span>•</span>
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(selectedMedia.date).toLocaleDateString()}</span>
                  </div>
                  <DialogTitle className="text-2xl">{selectedMedia.title}</DialogTitle>
                  <DialogDescription className="text-base leading-relaxed">
                    {selectedMedia.description}
                  </DialogDescription>
                </DialogHeader>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

/**
 * Featured Story Section
 */
function FeaturedStorySection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vision-600 to-vision-700 px-4 py-2 text-sm font-semibold text-white">
            <BookOpen className="h-4 w-4" />
            Featured Story
          </div>
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            {MOCK_FEATURED_STORY.title}
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Video/Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="relative overflow-hidden rounded-3xl border-4 border-primary/20 shadow-2xl">
              {MOCK_FEATURED_STORY.videoUrl ? (
                <div className="aspect-video">
                  <iframe
                    src={MOCK_FEATURED_STORY.videoUrl}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative aspect-video">
                  <Image
                    src={MOCK_FEATURED_STORY.imageUrl}
                    alt={MOCK_FEATURED_STORY.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              {MOCK_FEATURED_STORY.description}
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              {MOCK_FEATURED_STORY.fullDescription}
            </p>

            {/* Stats */}
            <div className="mb-8 grid grid-cols-2 gap-4">
              {MOCK_FEATURED_STORY.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="rounded-xl border-2 border-primary/20 bg-background/60 p-4 backdrop-blur-md"
                >
                  <div className="mb-1 bg-gradient-to-r from-vision-700 to-vision-800 bg-clip-text text-2xl font-extrabold text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-vision-600 to-vision-700 text-white shadow-xl transition-all hover:scale-105"
              asChild
            >
              <Link href="/programs">
                Learn More About Our Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * CTA Section
 */
function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-vision-700 via-vision-800 to-vision-500" />

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            {MOCK_MEDIA_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_MEDIA_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-700 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_MEDIA_CTA.primaryButton.href}>
                {MOCK_MEDIA_CTA.primaryButton.text}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_MEDIA_CTA.secondaryButton.href}>
                {MOCK_MEDIA_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Media Page Component
 */
export default function MediaPage() {
  return (
    <>
      <HeroSection />
      <MediaGallerySection />
      <FeaturedStorySection />
      <CTASection />
    </>
  );
}
