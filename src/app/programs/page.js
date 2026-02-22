"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Mic,
  Star,
  Heart,
  Users,
  Check,
  Clock,
  MapPin,
  Layers,
  Smile,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Quote,
  Award,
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
  MOCK_PROGRAMS_HERO,
  MOCK_PROGRAMS_LIST,
  MOCK_TESTIMONIALS,
  MOCK_PROGRAMS_CTA,
  MOCK_PROGRAM_STATS,
} from "@/lib/mock-data-programs";

// Icon mapping
const iconMap = {
  "book-open": BookOpen,
  briefcase: Briefcase,
  mic: Mic,
  star: Star,
  heart: Heart,
  users: Users,
  layers: Layers,
  smile: Smile,
  calendar: Calendar,
  award: Award,
};

/**
 * Hero Section
 */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-100 via-vision-50 to-vision-100 py-20 dark:from-secondary-900 dark:via-secondary-800 dark:to-background md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={MOCK_PROGRAMS_HERO.imageUrl}
          alt="Vision International School Programs"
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
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="mb-6 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-800 bg-clip-text text-5xl font-extrabold leading-tight text-transparent md:text-6xl lg:text-7xl">
            {MOCK_PROGRAMS_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_PROGRAMS_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_PROGRAMS_HERO.description}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_PROGRAM_STATS.map((stat, index) => {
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
                  <div className="mb-1 bg-gradient-to-r from-vision-600 to-vision-700 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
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
 * Programs Grid Section
 */
function ProgramsGridSection() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            All Programs
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Explore our comprehensive suite of programs designed to support
            every aspect of your journey as a Hafidh
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_PROGRAMS_LIST.map((program, index) => {
            const Icon = iconMap[program.icon];
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`group h-full overflow-hidden border-2 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-2xl ${
                    program.featured ? "border-primary/30 shadow-xl" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-20`}
                    />
                    <Image
                      src={program.imageUrl}
                      alt={program.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    {program.featured && (
                      <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-vision-600 to-vision-700 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                        <Star className="h-3 w-3 fill-white" />
                        Featured
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background/90 backdrop-blur-md">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <CardHeader>
                    <div className="mb-2 inline-block rounded-full bg-gradient-to-r from-vision-600/10 to-vision-700/10 px-3 py-1 text-xs font-semibold text-primary">
                      {program.category}
                    </div>
                    <CardTitle className="text-xl">{program.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {program.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Info */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{program.frequency}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{program.mode}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4 text-primary" />
                        <span>{program.participants}</span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-vision-600 to-vision-700 text-white transition-all hover:scale-105"
                      asChild
                    >
                      <Link href={`/programs/${program.id}`}>
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Featured Program Section
 */
function FeaturedProgramSection() {
  const featuredProgram = MOCK_PROGRAMS_LIST.find((p) => p.featured);
  if (!featuredProgram) return null;

  const Icon = iconMap[featuredProgram.icon];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      {/* Decorative Elements */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vision-600 to-vision-700 px-4 py-2 text-sm font-semibold text-white">
            <Star className="h-4 w-4 fill-white" />
            Featured Program
          </div>
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            {featuredProgram.title}
          </h2>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 md:order-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-primary/20 shadow-2xl">
              <Image
                src={featuredProgram.imageUrl}
                alt={featuredProgram.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-gradient-to-br from-vision-600/30 to-vision-700/30 blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-vision-600/10 to-vision-700/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>

            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              {featuredProgram.fullDescription}
            </p>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="mb-4 text-xl font-semibold">Key Benefits</h3>
              <div className="space-y-3">
                {featuredProgram.benefits.slice(0, 4).map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-vision-500/20 to-vision-400/20">
                      <Check className="h-3 w-3 text-vision-500" />
                    </div>
                    <p className="text-base">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-gradient-to-r from-vision-600 to-vision-700 text-white shadow-xl transition-all hover:scale-105"
                asChild
              >
                <Link href="/contact">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 transition-all hover:scale-105"
                asChild
              >
                <Link href={`/programs/${featuredProgram.id}`}>
                  Learn More
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Testimonials Section
 */
function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === MOCK_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? MOCK_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const currentTestimonial = MOCK_TESTIMONIALS[currentIndex];

  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Success Stories
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Hear from Huffaadh whose lives have been transformed through our
            programs
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <Quote className="mb-6 h-12 w-12 text-primary/30" />
              <p className="mb-8 text-xl leading-relaxed md:text-2xl">
                "{currentTestimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-primary/20">
                  <Image
                    src={currentTestimonial.imageUrl}
                    alt={currentTestimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">{currentTestimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {currentTestimonial.role}
                  </p>
                  <p className="text-xs text-primary">
                    {currentTestimonial.program}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <div className="flex gap-2">
            {MOCK_TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-primary/30 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="rounded-full"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* All Testimonials Grid (Hidden on Mobile) */}
        <div className="mt-16 hidden grid-cols-3 gap-6 lg:grid">
          {MOCK_TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 transition-all hover:border-primary/50 hover:shadow-xl">
                <CardHeader>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.imageUrl}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    "{testimonial.quote.substring(0, 120)}..."
                  </p>
                  <p className="mt-3 text-xs font-semibold text-primary">
                    {testimonial.program}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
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
      <div className="absolute inset-0 bg-gradient-to-br from-vision-600 via-vision-700 to-vision-800" />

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
            {MOCK_PROGRAMS_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_PROGRAMS_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-600 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_PROGRAMS_CTA.primaryButton.href}>
                {MOCK_PROGRAMS_CTA.primaryButton.text}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_PROGRAMS_CTA.secondaryButton.href}>
                {MOCK_PROGRAMS_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Programs Page Component
 */
export default function ProgramsPage() {
  return (
    <>
      <HeroSection />
      <ProgramsGridSection />
      <FeaturedProgramSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
