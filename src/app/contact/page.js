"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  HelpCircle,
  UserCheck,
  Handshake,
  Heart,
  Camera,
  Users,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  Smile,
  Globe,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MOCK_CONTACT_HERO,
  MOCK_CONTACT_INFO,
  MOCK_SOCIAL_LINKS,
  MOCK_OFFICE_HOURS,
  MOCK_CONTACT_REASONS,
  MOCK_MAP_CONFIG,
  MOCK_CONTACT_CTA,
  MOCK_CONTACT_STATS,
} from "@/lib/mock-data-contact";

// Icon mapping
const iconMap = {
  mail: Mail,
  phone: Phone,
  "message-circle": MessageCircle,
  "map-pin": MapPin,
  clock: Clock,
  "help-circle": HelpCircle,
  "user-check": UserCheck,
  handshake: Handshake,
  heart: Heart,
  camera: Camera,
  users: Users,
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  linkedin: Linkedin,
  smile: Smile,
  globe: Globe,
  "message-square": MessageSquare,
  "book-open": BookOpen,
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
          src={MOCK_CONTACT_HERO.imageUrl}
          alt="Contact Vision International School"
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
            {MOCK_CONTACT_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_CONTACT_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_CONTACT_HERO.description}
          </p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_CONTACT_STATS.map((stat, index) => {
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
 * Contact Reasons Section
 */
function ContactReasonsSection() {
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
            How Can We Help?
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Choose the reason that best fits your inquiry
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_CONTACT_REASONS.map((reason, index) => {
            const Icon = iconMap[reason.icon];
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full border-2 border-primary/20 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-vision-600 to-vision-700">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{reason.title}</CardTitle>
                    <CardDescription>{reason.description}</CardDescription>
                  </CardHeader>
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
 * Contact Info & Form Section
 */
function ContactInfoFormSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    reason: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Thank you for contacting us! We'll respond within 24 hours. (This is a mock form)");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="mb-6 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent">
                Get In Touch
              </h2>
              <p className="text-lg text-muted-foreground">
                Reach out through any of these channels
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              {MOCK_CONTACT_INFO.map((info) => {
                const Icon = iconMap[info.icon];
                return (
                  <Card
                    key={info.id}
                    className="group overflow-hidden border-2 border-primary/20 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-xl"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${info.color}`}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold">{info.label}</div>
                          <a
                            href={info.href}
                            className="text-sm text-primary hover:underline"
                          >
                            {info.value}
                          </a>
                          <div className="text-xs text-muted-foreground">
                            {info.description}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Office Hours */}
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Office Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {MOCK_OFFICE_HOURS.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between border-b border-border/50 pb-2 last:border-0"
                    >
                      <span className="font-medium">{schedule.day}</span>
                      <span className="text-muted-foreground">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Connect With Us</h3>
              <div className="flex flex-wrap gap-3">
                {MOCK_SOCIAL_LINKS.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 rounded-lg border-2 border-primary/20 bg-background px-4 py-2 transition-all hover:scale-105 hover:border-primary/50 hover:shadow-lg"
                    >
                      <Icon className="h-5 w-5" style={{ color: social.color }} />
                      <div>
                        <div className="text-sm font-semibold">{social.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {social.followers}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-primary/20 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form and we'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        placeholder="How can we help?"
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason *</Label>
                      <Select
                        value={formData.reason}
                        onValueChange={(value) =>
                          setFormData({ ...formData, reason: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {MOCK_CONTACT_REASONS.map((reason) => (
                            <SelectItem key={reason.id} value={reason.title}>
                              {reason.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <textarea
                      id="message"
                      rows={6}
                      className="w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      placeholder="Tell us more about your inquiry..."
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-vision-600 to-vision-700 text-white shadow-xl transition-all hover:scale-105"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Map Section
 */
function MapSection() {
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
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Find Us Here
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Visit our office in {MOCK_MAP_CONFIG.location}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border-4 border-primary/20 shadow-2xl"
        >
          <iframe
            src={MOCK_MAP_CONFIG.embedUrl}
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </motion.div>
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
            {MOCK_CONTACT_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_CONTACT_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-700 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_CONTACT_CTA.primaryButton.href}>
                {MOCK_CONTACT_CTA.primaryButton.text}
                <Send className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_CONTACT_CTA.secondaryButton.href}>
                {MOCK_CONTACT_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Contact Page Component
 */
export default function ContactPage() {
  return (
    <>
      <HeroSection />
      <ContactReasonsSection />
      <ContactInfoFormSection />
      <MapSection />
      <CTASection />
    </>
  );
}
