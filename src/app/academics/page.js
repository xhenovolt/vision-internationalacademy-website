"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Star,
  Award,
  Calendar,
  Mic,
  Heart,
  Music,
  BookOpen,
  Beaker,
  Globe,
  Palette,
  Trophy,
  Users,
  ChevronRight,
  BarChart3,
  Laptop,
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
  MOCK_ACADEMICS_HERO,
  MOCK_ACADEMIC_STATS,
  MOCK_PLE_PERFORMANCE,
  MOCK_ULEEE_PERFORMANCE,
  MOCK_ACADEMIC_ACHIEVEMENTS,
  MOCK_CURRICULUM_HIGHLIGHTS,
  MOCK_FACULTY_HIGHLIGHTS,
  MOCK_ACADEMICS_CTA,
} from "@/lib/mock-data-academics";

// Icon mapping
const iconMap = {
  "trending-up": TrendingUp,
  star: Star,
  award: Award,
  calendar: Calendar,
  mic: Mic,
  heart: Heart,
  music: Music,
  "book-open": BookOpen,
  beaker: Beaker,
  globe: Globe,
  palette: Palette,
  trophy: Trophy,
  users: Users,
  laptop: Laptop,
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
          src={MOCK_ACADEMICS_HERO.imageUrl}
          alt="Academic Excellence"
          fill
          className="object-cover opacity-10 dark:opacity-5"
          priority
        />
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 bg-gradient-to-r from-vision-600/5 via-transparent to-vision-700/5"
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-primary/5 px-4 py-2"
          >
            <Star className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Academic Excellence</span>
          </motion.div>

          <h1 className="mb-6 bg-gradient-to-r from-vision-600 to-vision-700 bg-clip-text text-4xl font-extrabold text-transparent dark:from-vision-400 dark:to-vision-300 md:text-6xl lg:text-7xl">
            {MOCK_ACADEMICS_HERO.title}
          </h1>

          <p className="mb-4 text-xl text-muted-foreground md:text-2xl">
            {MOCK_ACADEMICS_HERO.subtitle}
          </p>

          <p className="mx-auto mb-10 max-w-3xl text-lg text-muted-foreground">
            {MOCK_ACADEMICS_HERO.description}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button asChild size="lg" className="rounded-xl">
              <Link href="/contact">
                Explore Our Programs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Stats Section
 */
function StatsSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Our Academic Performance
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Consistent excellence in national examinations and student development
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {MOCK_ACADEMIC_STATS.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <motion.div
                key={stat.label}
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
                    <div className="bg-gradient-to-r from-vision-600 to-vision-700 bg-clip-text text-3xl font-extrabold text-transparent">
                      {stat.value}
                    </div>
                    <CardTitle className="text-lg">{stat.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{stat.description}</CardDescription>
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
 * PLE Performance Section
 */
function PLEPerformanceSection() {
  const latestYear = MOCK_PLE_PERFORMANCE.years[MOCK_PLE_PERFORMANCE.years.length - 1];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50 to-background py-20 dark:from-secondary-900/50 dark:to-background md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {MOCK_PLE_PERFORMANCE.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {MOCK_PLE_PERFORMANCE.description}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Latest Year Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">{latestYear.year} Results</CardTitle>
                <CardDescription>Latest examination performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-gradient-to-br from-vision-600/10 to-vision-700/10 p-4">
                    <div className="text-sm font-medium text-muted-foreground">Students Sat</div>
                    <div className="text-3xl font-bold text-primary">{latestYear.studentsTaken}</div>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-emerald-600/10 to-teal-700/10 p-4">
                    <div className="text-sm font-medium text-muted-foreground">Pass Rate</div>
                    <div className="text-3xl font-bold text-emerald-600">{latestYear.passPercentage}%</div>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-blue-600/10 to-cyan-700/10 p-4">
                    <div className="text-sm font-medium text-muted-foreground">Avg Score</div>
                    <div className="text-3xl font-bold text-blue-600">{latestYear.averageScore}/10</div>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-purple-600/10 to-pink-700/10 p-4">
                    <div className="text-sm font-medium text-muted-foreground">Top Score</div>
                    <div className="text-3xl font-bold text-purple-600">{latestYear.topScore}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Division Performance</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Division 1</span>
                      <span className="font-bold text-primary">{latestYear.division1} students</span>
                    </div>
                    <div className="h-2 rounded-full bg-primary/20">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${(latestYear.division1 / latestYear.studentsTaken) * 100}%`,
                        }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        viewport={{ once: true }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Division 2</span>
                    <span className="font-bold text-muted-foreground">{latestYear.division2} students</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${(latestYear.division2 / latestYear.studentsTaken) * 100}%`,
                      }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      viewport={{ once: true }}
                      className="h-full rounded-full bg-muted-foreground"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Subject Performance */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="h-full border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Subject Performance</CardTitle>
                <CardDescription>{latestYear.year} average scores</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(latestYear.subjects).map(([subject, score], index) => (
                  <div key={subject}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">{subject}</span>
                      <span className="font-bold text-primary">{score}/10</span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(score / 10) * 100}%` }}
                      transition={{ delay: index * 0.1, duration: 0.8 }}
                      viewport={{ once: true }}
                      className="h-3 rounded-full bg-gradient-to-r from-vision-600 to-vision-700"
                      style={{ maxWidth: "100%" }}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Five Year Trend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle>Five Year Performance Trend</CardTitle>
              <CardDescription>Pass rate and average scores over the years</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-primary/20">
                      <th className="px-4 py-3 text-left font-semibold">Year</th>
                      <th className="px-4 py-3 text-center font-semibold">Students</th>
                      <th className="px-4 py-3 text-center font-semibold">Div 1</th>
                      <th className="px-4 py-3 text-center font-semibold">Pass %</th>
                      <th className="px-4 py-3 text-center font-semibold">Avg Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_PLE_PERFORMANCE.years.map((year) => (
                      <tr key={year.year} className="border-b border-primary/10 hover:bg-primary/5">
                        <td className="px-4 py-3 font-semibold text-primary">{year.year}</td>
                        <td className="px-4 py-3 text-center">{year.studentsTaken}</td>
                        <td className="px-4 py-3 text-center">{year.division1}</td>
                        <td className="px-4 py-3 text-center">{year.passPercentage}%</td>
                        <td className="px-4 py-3 text-center font-semibold">{year.averageScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Achievements Section
 */
function AchievementsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Notable Achievements
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Recognition of our students and staff for excellence beyond the classroom
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_ACADEMIC_ACHIEVEMENTS.map((achievement, index) => {
            const Icon = iconMap[achievement.icon];
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-2 transition-all hover:shadow-xl">
                  <CardHeader>
                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${achievement.color} transition-all group-hover:scale-110`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="mb-2 flex items-center justify-between">
                      <CardTitle>{achievement.title}</CardTitle>
                      <span className="text-xs font-semibold text-primary">{achievement.year}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {achievement.description}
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
 * Curriculum Section
 */
function CurriculumSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50 to-background py-20 dark:from-secondary-900/50 dark:to-background md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Our Curriculum Excellence
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive approach to learning combining academics, values, and holistic development
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_CURRICULUM_HIGHLIGHTS.map((curriculum, index) => {
            const Icon = iconMap[curriculum.icon];
            return (
              <motion.div
                key={curriculum.id}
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
                    <CardTitle>{curriculum.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-base">
                      {curriculum.description}
                    </CardDescription>
                    <ul className="space-y-2">
                      {curriculum.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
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
 * Faculty Section
 */
function FacultySection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Our Faculty
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Experienced educators with advanced qualifications and commitment to student success
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {MOCK_FACULTY_HIGHLIGHTS.map((faculty, index) => {
            const Icon = iconMap[faculty.icon];
            return (
              <motion.div
                key={faculty.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl">{faculty.qualification}</CardTitle>
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Staff Members</span>
                        <span className="text-2xl font-bold text-primary">{faculty.count}</span>
                      </div>
                      <div className="h-3 rounded-full bg-primary/20">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${faculty.percentage}%` }}
                          transition={{ delay: 0.3, duration: 0.8 }}
                          viewport={{ once: true }}
                          className="h-full rounded-full bg-primary"
                        />
                      </div>
                      <div className="text-right text-xs font-semibold text-muted-foreground">
                        {faculty.percentage}% of faculty
                      </div>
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
    <section className="relative overflow-hidden bg-gradient-to-r from-vision-600 to-vision-700 py-20 dark:from-vision-900 dark:to-secondary-900 md:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            {MOCK_ACADEMICS_CTA.title}
          </h2>

          <p className="mb-10 text-xl text-white/90">
            {MOCK_ACADEMICS_CTA.description}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" variant="secondary" className="rounded-xl font-semibold">
              <Link href={MOCK_ACADEMICS_CTA.buttonLink}>
                {MOCK_ACADEMICS_CTA.buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Main Page Component
 */
export default function AcademicsPage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PLEPerformanceSection />
      <AchievementsSection />
      <CurriculumSection />
      <FacultySection />
      <CTASection />
    </>
  );
}
