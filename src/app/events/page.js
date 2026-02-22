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
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Layers,
  ChevronLeft,
  ChevronRight,
  Filter,
  UserCheck,
  Award,
  Music,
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
  MOCK_EVENTS_HERO,
  MOCK_EVENTS_LIST,
  MOCK_CALENDAR_EVENTS,
  MOCK_EVENT_CATEGORIES,
  MOCK_EVENTS_CTA,
  MOCK_EVENT_STATS,
} from "@/lib/mock-data-events";

// Icon mapping
const iconMap = {
  "book-open": BookOpen,
  briefcase: Briefcase,
  mic: Mic,
  star: Star,
  heart: Heart,
  users: Users,
  calendar: CalendarIcon,
  layers: Layers,
  "map-pin": MapPin,
  award: Award,
  music: Music,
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
          src={MOCK_EVENTS_HERO.imageUrl}
          alt="Vision International School Events"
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
            {MOCK_EVENTS_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_EVENTS_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_EVENTS_HERO.description}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_EVENT_STATS.map((stat, index) => {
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
 * Calendar Section
 */
function CalendarSection() {
  const [currentMonth, setCurrentMonth] = React.useState(11); // December (0-indexed)
  const [currentYear] = React.useState(2025);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

  // Get events for specific date
  const getEventsForDate = (day) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return MOCK_CALENDAR_EVENTS.filter(event => event.date === dateStr);
  };

  const nextMonth = () => {
    setCurrentMonth((prev) => (prev === 11 ? 0 : prev + 1));
  };

  const prevMonth = () => {
    setCurrentMonth((prev) => (prev === 0 ? 11 : prev - 1));
  };

  return (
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
            Events Calendar
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Plan ahead and never miss an event
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl"
        >
          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevMonth}
                  className="rounded-full"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <h3 className="text-2xl font-bold">
                  {monthNames[currentMonth]} {currentYear}
                </h3>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextMonth}
                  className="rounded-full"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Days of week */}
              <div className="mb-4 grid grid-cols-7 gap-2 text-center text-sm font-semibold text-muted-foreground">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day}>{day}</div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {/* Empty cells for days before month starts */}
                {Array.from({ length: firstDay }).map((_, index) => (
                  <div key={`empty-${index}`} className="aspect-square" />
                ))}

                {/* Days of month */}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const events = getEventsForDate(day);
                  const hasEvents = events.length > 0;

                  return (
                    <motion.div
                      key={day}
                      whileHover={{ scale: hasEvents ? 1.1 : 1 }}
                      className="group relative aspect-square"
                    >
                      <div
                        className={`flex h-full w-full flex-col items-center justify-center rounded-lg border-2 transition-all ${
                          hasEvents
                            ? "cursor-pointer border-primary/30 bg-gradient-to-br from-vision-600/10 to-vision-700/10 hover:border-primary hover:shadow-lg"
                            : "border-transparent bg-background/50"
                        }`}
                      >
                        <span className="text-sm font-semibold">{day}</span>
                        {hasEvents && (
                          <div className="mt-1 flex gap-1">
                            {events.slice(0, 3).map((event) => {
                              const Icon = iconMap[event.icon];
                              return (
                                <Icon
                                  key={event.id}
                                  className="h-3 w-3 text-primary"
                                />
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Tooltip */}
                      {hasEvents && (
                        <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 hidden -translate-x-1/2 rounded-lg border-2 border-primary/20 bg-background p-3 shadow-xl group-hover:block">
                          <div className="min-w-[200px] space-y-2">
                            {events.map((event) => {
                              const Icon = iconMap[event.icon];
                              return (
                                <div key={event.id} className="flex items-start gap-2 text-xs">
                                  <Icon className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                                  <span className="line-clamp-2">{event.title}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Event Cards Section
 */
function EventCardsSection() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");

  const filteredEvents =
    selectedCategory === "all"
      ? MOCK_EVENTS_LIST
      : MOCK_EVENTS_LIST.filter((event) => event.category === selectedCategory);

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
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Upcoming Events
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Browse and register for events that match your interests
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
          {MOCK_EVENT_CATEGORIES.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.value)}
              className={`transition-all hover:scale-105 ${
                selectedCategory === category.value
                  ? `bg-gradient-to-r ${category.color} text-white`
                  : ""
              }`}
            >
              <Filter className="mr-2 h-4 w-4" />
              {category.name}
            </Button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => {
            const Icon = iconMap[event.icon];
            const progressPercentage = (event.registered / parseInt(event.capacity)) * 100;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`group h-full overflow-hidden border-2 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-2xl ${
                    event.featured ? "border-primary/30 shadow-xl" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-20`}
                    />
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                    />
                    {event.featured && (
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
                      {event.category}
                    </div>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {event.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Event Details */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CalendarIcon className="h-4 w-4 text-primary" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    {/* Registration Progress */}
                    <div>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <UserCheck className="h-3 w-3" />
                          {event.registered} registered
                        </span>
                        <span className="text-muted-foreground">{event.capacity}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r ${event.color}`}
                        />
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-vision-600 to-vision-700 text-white transition-all hover:scale-105"
                      asChild
                    >
                      <Link href={`/events/${event.id}`}>
                        Register Now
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
 * Featured Event Section
 */
function FeaturedEventSection() {
  const featuredEvent = MOCK_EVENTS_LIST.find((e) => e.featured);
  if (!featuredEvent) return null;

  const Icon = iconMap[featuredEvent.icon];

  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-vision-600 to-vision-700 px-4 py-2 text-sm font-semibold text-white">
            <Star className="h-4 w-4 fill-white" />
            Featured Event
          </div>
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            {featuredEvent.title}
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
                src={featuredEvent.imageUrl}
                alt={featuredEvent.title}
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
              {featuredEvent.fullDescription}
            </p>

            {/* Event Details */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-3">
                <CalendarIcon className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-semibold">
                    {new Date(featuredEvent.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-semibold">{featuredEvent.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">{featuredEvent.location}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-gradient-to-r from-vision-600 to-vision-700 text-white shadow-xl transition-all hover:scale-105"
                asChild
              >
                <Link href="/contact">
                  Register Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 transition-all hover:scale-105"
                asChild
              >
                <Link href={`/events/${featuredEvent.id}`}>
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
            {MOCK_EVENTS_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_EVENTS_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-700 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_EVENTS_CTA.primaryButton.href}>
                {MOCK_EVENTS_CTA.primaryButton.text}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_EVENTS_CTA.secondaryButton.href}>
                {MOCK_EVENTS_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Events Page Component
 */
export default function EventsPage() {
  return (
    <>
      <HeroSection />
      <CalendarSection />
      <EventCardsSection />
      <FeaturedEventSection />
      <CTASection />
    </>
  );
}
