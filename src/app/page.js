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
  Target,
  Eye,
  Users,
  Heart,
  Check,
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
  MOCK_HERO_DATA,
  MOCK_ABOUT_DATA,
  MOCK_PROGRAMS_DATA,
} from "@/lib/mock-data";

// Icon mapping
const iconMap = {
  "book-open": BookOpen,
  briefcase: Briefcase,
  mic: Mic,
  star: Star,
  target: Target,
  eye: Eye,
  users: Users,
  heart: Heart,
};

/**
 * Hero Section
 * Full-width gradient background with image and CTAs
 */
function HeroSection() {
  return (
    <section className="relative min-h-[85vh] overflow-hidden bg-gradient-to-br from-vision-50 via-vision-100 to-vision-200 dark:from-vision-950 dark:via-secondary-900 dark:to-secondary-800">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-vision-600/20 via-vision-500/20 to-transparent dark:from-vision-950/40 dark:to-transparent" />
        <Image
          src={MOCK_HERO_DATA.imageUrl}
          alt="Vision International School"
          fill
          className="object-cover opacity-20 dark:opacity-10"
          priority
        />
      </div>

      {/* Animated Background Elements */}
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
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-vision-600/30 to-vision-700/30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gradient-to-br from-vision-500/30 to-vision-400/30 blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto flex min-h-[85vh] items-center px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/60 px-5 py-2 text-sm font-medium backdrop-blur-md"
            >
              <Star className="h-4 w-4 fill-vision-600 text-vision-600" />
              <span className="text-foreground">
                Education, Discipline, and Excellence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-6 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-800 bg-clip-text text-5xl font-extrabold leading-tight text-transparent md:text-7xl lg:text-8xl"
            >
              {MOCK_HERO_DATA.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-4 text-lg leading-relaxed text-foreground/80 md:text-xl lg:text-2xl"
            >
              {MOCK_HERO_DATA.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mb-10 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {MOCK_HERO_DATA.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                className="group bg-gradient-to-r from-accent-warning to-accent-danger text-lg text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
                asChild
              >
                <Link href={MOCK_HERO_DATA.ctaPrimary.href}>
                  {MOCK_HERO_DATA.ctaPrimary.text}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-vision-600 dark:border-vision-400 bg-background/60 text-lg text-vision-600 dark:text-vision-400 backdrop-blur-md transition-all hover:scale-105 hover:bg-vision-600/10"
                asChild
              >
                <Link href={MOCK_HERO_DATA.ctaSecondary.href}>
                  {MOCK_HERO_DATA.ctaSecondary.text}
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex h-12 w-8 items-start justify-center rounded-full border-2 border-foreground/30 p-2"
        >
          <div className="h-2 w-1 rounded-full bg-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/**
 * About Vision International Section
 * Mission, Vision, Who We Are, Our Values
 */
function AboutSection() {
  const aboutItems = [
    MOCK_ABOUT_DATA.mission,
    MOCK_ABOUT_DATA.vision,
    MOCK_ABOUT_DATA.whoWeAre,
    MOCK_ABOUT_DATA.whyWeExist,
  ];

  return (
    <section className="relative py-20 md:py-32">
      {/* Background Gradient Line */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-transparent via-vision-600 to-transparent opacity-20" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-800 bg-clip-text text-4xl font-bold text-transparent md:text-5xl lg:text-6xl">
            About Vision International
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
            Quality education combining academic excellence with Islamic values and holistic development
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {aboutItems.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-2 border-vision-200 dark:border-secondary-700 transition-all hover:border-vision-600 dark:hover:border-vision-400 hover:shadow-2xl bg-gradient-to-br from-vision-50 to-vision-100/50 dark:from-secondary-900 dark:to-vision-950">
                  <CardHeader>
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-vision-500/20 to-vision-600/20 transition-all group-hover:scale-110 group-hover:from-vision-500/40 group-hover:to-vision-600/40">
                      <Icon className="h-7 w-7 text-vision-600 dark:text-vision-400" />
                    </div>
                    <CardTitle className="text-2xl text-vision-900 dark:text-vision-100">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed text-muted-foreground">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-vision-600 to-transparent opacity-20" />
    </section>
  );
}

/**
 * Programs Snapshot Section
 * Showcase of Vision International programs
 */
function ProgramsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-100/30 py-20 dark:from-background dark:via-background dark:to-secondary-900/20 md:py-32">
      {/* Decorative Elements */}
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />
      <div className="absolute bottom-20 left-0 h-72 w-72 rounded-full bg-gradient-to-br from-vision-500/20 to-vision-400/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-600 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl lg:text-6xl">
            Our Programs
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
            Comprehensive initiatives designed to support holistic learner development
          </p>
        </motion.div>

        <div className="grid gap-8 lg:gap-12">
          {MOCK_PROGRAMS_DATA.map((program, index) => {
            const Icon = iconMap[program.icon];
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`group overflow-hidden border-2 border-vision-200 dark:border-secondary-700 transition-all hover:border-vision-600 dark:hover:border-vision-400 hover:shadow-2xl bg-gradient-to-br from-vision-50 to-vision-100/50 dark:from-secondary-900 dark:to-vision-950 ${
                    program.featured ? "border-vision-600 dark:border-vision-400 shadow-xl" : ""
                  }`}
                >
                  <div
                    className={`grid gap-6 md:grid-cols-2 ${
                      isEven ? "" : "md:grid-flow-dense"
                    }`}
                  >
                    {/* Image */}
                    <div
                      className={`relative h-64 md:h-auto ${
                        isEven ? "" : "md:col-start-2"
                      }`}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-br from-vision-600/30 to-vision-700/30`}
                      />
                      <Image
                        src={program.imageUrl}
                        alt={program.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                      {program.featured && (
                        <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-accent-warning to-accent-danger px-4 py-2 text-sm font-semibold text-white shadow-lg">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-vision-600/20 to-vision-700/20">
                        <Icon className="h-6 w-6 text-vision-600 dark:text-vision-400" />
                      </div>

                      <h3 className="mb-3 text-2xl font-bold md:text-3xl text-vision-900 dark:text-vision-100">
                        {program.title}
                      </h3>

                      <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                        {program.description}
                      </p>

                      {/* Features */}
                      <div className="mb-6 space-y-2">
                        {program.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-vision-600 dark:text-vision-400" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-semibold text-foreground">
                            Frequency:
                          </span>{" "}
                          {program.frequency}
                        </div>
                        <div>
                          <span className="font-semibold text-foreground">
                            Mode:
                          </span>{" "}
                          {program.mode}
                        </div>
                        <div>
                          <span className="font-semibold text-foreground">
                            Participants:
                          </span>{" "}
                          {program.participants}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-vision-600 to-vision-700 text-lg text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
            asChild
          >
            <Link href="/programs">
              Explore All Programs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Home Page Component
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
    </>
  );
}
