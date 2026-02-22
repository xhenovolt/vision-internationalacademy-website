"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Target,
  Eye,
  Users,
  MapPin,
  Heart,
  Sparkles,
  UserX,
  Brain,
  Briefcase,
  Award,
  Coins,
  BookOpen,
  Check,
  Star,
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
  MOCK_ABOUT_HERO,
  MOCK_MISSION,
  MOCK_VISION,
  MOCK_WHO_WE_ARE,
  MOCK_TEAM_MEMBERS,
  MOCK_WHY_WE_EXIST,
  MOCK_ABOUT_CTA,
} from "@/lib/mock-data-about";

// Icon mapping
const iconMap = {
  target: Target,
  eye: Eye,
  users: Users,
  "map-pin": MapPin,
  heart: Heart,
  sparkles: Sparkles,
  "user-x": UserX,
  brain: Brain,
  briefcase: Briefcase,
  award: Award,
  coins: Coins,
  "book-open": BookOpen,
  star: Star,
};

/**
 * Hero Section
 */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50 via-vision-100 to-vision-100 py-20 dark:from-secondary-900 dark:via-secondary-800 dark:to-background md:py-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={MOCK_ABOUT_HERO.imageUrl}
          alt="Vision International School Community"
          fill
          className="object-cover opacity-10 dark:opacity-5"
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
            {MOCK_ABOUT_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_ABOUT_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_ABOUT_HERO.description}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_ABOUT_HERO.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                className="rounded-2xl border-2 border-primary/20 bg-background/60 p-6 backdrop-blur-md"
              >
                <div className="mb-2 bg-gradient-to-r from-vision-600 to-vision-700 bg-clip-text text-4xl font-extrabold text-transparent md:text-5xl">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Mission Section
 */
function MissionSection() {
  const Icon = iconMap[MOCK_MISSION.icon];

  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl"
        >
          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardHeader className="text-center">
              <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-vision-600/10 to-vision-700/10">
                <Icon className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="mb-4 bg-gradient-to-r from-vision-600 to-vision-700 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                {MOCK_MISSION.title}
              </CardTitle>
              <CardDescription className="text-lg leading-relaxed md:text-xl">
                {MOCK_MISSION.statement}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {MOCK_MISSION.points.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-vision-500/20 to-vision-400/20">
                      <Check className="h-4 w-4 text-vision-500" />
                    </div>
                    <p className="text-base leading-relaxed">{point}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Vision Section
 */
function VisionSection() {
  const Icon = iconMap[MOCK_VISION.icon];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-400/30 via-background to-vision-50/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-primary/20 shadow-2xl">
              <Image
                src={MOCK_VISION.imageUrl}
                alt="Our Vision"
                fill
                className="object-cover transition-transform hover:scale-105"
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
          >
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-vision-600/10 to-vision-700/10">
              <Icon className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-4 bg-gradient-to-r from-vision-700 to-vision-800 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
              {MOCK_VISION.title}
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              {MOCK_VISION.statement}
            </p>

            <div className="space-y-3">
              {MOCK_VISION.goals.map((goal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-vision-700/20 to-vision-800/20">
                    <div className="h-2 w-2 rounded-full bg-gradient-to-br from-vision-700 to-vision-800" />
                  </div>
                  <p className="text-base">{goal}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Who We Are Section
 */
function WhoWeAreSection() {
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
            {MOCK_WHO_WE_ARE.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {MOCK_WHO_WE_ARE.description}
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {MOCK_WHO_WE_ARE.highlights.map((highlight, index) => {
            const Icon = iconMap[highlight.icon];
            return (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-2 transition-all hover:border-primary/50 hover:shadow-2xl">
                  <CardHeader>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-vision-600/10 to-vision-700/10 transition-all group-hover:scale-110">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{highlight.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {highlight.description}
                    </CardDescription>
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
 * Team Section
 */
function TeamSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      {/* Decorative Elements */}
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Meet Our Team
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Dedicated professionals leading the charge to empower our community
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full overflow-hidden border-2 transition-all hover:border-primary/50 hover:shadow-2xl">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-base font-semibold text-primary">
                    {member.role}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, idx) => (
                      <span
                        key={idx}
                        className="rounded-full bg-gradient-to-r from-vision-600/10 to-vision-700/10 px-3 py-1 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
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
 * Why We Exist Section
 */
function WhyWeExistSection() {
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
            {MOCK_WHY_WE_EXIST.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {MOCK_WHY_WE_EXIST.introduction}
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_WHY_WE_EXIST.problems.map((problem, index) => {
            const Icon = iconMap[problem.icon];
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-2 transition-all hover:border-primary/50 hover:shadow-2xl">
                  <CardHeader>
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-vision-600/10 to-vision-700/10 transition-all group-hover:scale-110">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{problem.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-base leading-relaxed">
                      {problem.description}
                    </CardDescription>
                    <div className="rounded-lg border-l-4 border-vision-500 bg-gradient-to-r from-vision-500/10 to-transparent p-4">
                      <p className="text-sm font-semibold text-vision-500">
                        Our Solution
                      </p>
                      <p className="mt-2 text-sm leading-relaxed">
                        {problem.solution}
                      </p>
                    </div>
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
            {MOCK_ABOUT_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_ABOUT_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-600 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_ABOUT_CTA.primaryButton.href}>
                {MOCK_ABOUT_CTA.primaryButton.text}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_ABOUT_CTA.secondaryButton.href}>
                {MOCK_ABOUT_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * About Page Component
 */
export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <VisionSection />
      <WhoWeAreSection />
      <TeamSection />
      <WhyWeExistSection />
      <CTASection />
    </>
  );
}
