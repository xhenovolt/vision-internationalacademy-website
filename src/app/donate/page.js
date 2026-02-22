"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Smartphone,
  Bitcoin,
  CreditCard,
  Users,
  Award,
  MapPin,
  TrendingUp,
  Check,
  Copy,
  Heart,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Send,
  Building,
  UserCheck,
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  MOCK_DONATE_HERO,
  MOCK_DONATION_METHODS,
  MOCK_DONATION_PACKAGES,
  MOCK_IMPACT_STATS,
  MOCK_DONATE_CTA,
  MOCK_DONATION_TESTIMONIALS,
  MOCK_FAQ_DONATE,
} from "@/lib/mock-data-donate";

// Icon mapping
const iconMap = {
  smartphone: Smartphone,
  bitcoin: Bitcoin,
  "credit-card": CreditCard,
  user: Users,
  award: Award,
  users: Users,
  "map-pin": MapPin,
  "trending-up": TrendingUp,
  send: Send,
  "book-open": BookOpen,
  building: Building,
  "user-check": UserCheck,
  heart: Heart,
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
          src={MOCK_DONATE_HERO.imageUrl}
          alt="Support Vision International School"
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
            {MOCK_DONATE_HERO.title}
          </h1>
          <p className="mb-6 text-xl leading-relaxed text-foreground/80 md:text-2xl">
            {MOCK_DONATE_HERO.subtitle}
          </p>
          <p className="mx-auto mb-12 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {MOCK_DONATE_HERO.description}
          </p>

          {/* Impact Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8"
          >
            {MOCK_IMPACT_STATS.map((stat, index) => {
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
 * Donation Packages Section
 */
function DonationPackagesSection() {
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
            Donation Packages
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Choose a package that fits your generosity
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {MOCK_DONATION_PACKAGES.map((pkg, index) => {
            const Icon = iconMap[pkg.icon];
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`group relative h-full overflow-hidden border-2 transition-all hover:scale-105 hover:shadow-2xl ${
                    pkg.popular
                      ? "border-primary/50 shadow-xl ring-2 ring-primary/20"
                      : "border-primary/20"
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute right-4 top-4 z-10 rounded-full bg-gradient-to-r from-vision-600 to-vision-700 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                      Most Popular
                    </div>
                  )}

                  <CardHeader className="text-center">
                    <div
                      className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${pkg.color}`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                    <div className="mt-4">
                      <div className="bg-gradient-to-r from-vision-700 to-vision-800 bg-clip-text text-4xl font-extrabold text-transparent">
                        {pkg.amount}
                      </div>
                      <div className="text-sm text-muted-foreground">{pkg.usd}</div>
                    </div>
                    <CardDescription className="mt-2">{pkg.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full bg-gradient-to-r ${pkg.color} text-white transition-all hover:scale-105`}
                      size="lg"
                    >
                      Choose Package
                      <ArrowRight className="ml-2 h-4 w-4" />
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
 * Payment Methods Section
 */
function PaymentMethodsSection() {
  const [copiedId, setCopiedId] = React.useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-gradient-to-br from-vision-600/20 to-vision-700/20 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Payment Methods
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Choose your preferred payment method
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {MOCK_DONATION_METHODS.map((method, index) => {
            const Icon = iconMap[method.icon];
            return (
              <motion.div
                key={method.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`overflow-hidden border-2 transition-all hover:shadow-xl ${
                    method.featured ? "border-primary/30 shadow-lg" : "border-primary/20"
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${method.color}`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle>{method.name}</CardTitle>
                        <CardDescription>{method.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Account Details */}
                    <div className="rounded-lg border-2 border-primary/20 bg-background/60 p-4">
                      <div className="mb-2 text-sm font-semibold text-muted-foreground">
                        Account Name
                      </div>
                      <div className="font-medium">{method.details.accountName}</div>

                      <div className="mb-2 mt-4 text-sm font-semibold text-muted-foreground">
                        Account Number
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="flex-1 rounded bg-muted px-3 py-2 text-sm font-mono">
                          {method.details.accountNumber}
                        </code>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            copyToClipboard(method.details.accountNumber, method.id)
                          }
                        >
                          {copiedId === method.id ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      {method.details.network && (
                        <>
                          <div className="mb-2 mt-4 text-sm font-semibold text-muted-foreground">
                            Network
                          </div>
                          <div className="font-medium">{method.details.network}</div>
                        </>
                      )}

                      {method.details.bankName && (
                        <>
                          <div className="mb-2 mt-4 text-sm font-semibold text-muted-foreground">
                            Bank
                          </div>
                          <div className="font-medium">{method.details.bankName}</div>
                        </>
                      )}
                    </div>

                    {/* Instructions */}
                    <div>
                      <div className="mb-2 text-sm font-semibold">Instructions:</div>
                      <ol className="space-y-2 text-sm text-muted-foreground">
                        {method.details.instructions.map((instruction, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="font-semibold">{idx + 1}.</span>
                            <span>{instruction}</span>
                          </li>
                        ))}
                      </ol>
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
 * Donation Form Section
 */
function DonationFormSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    amount: "",
    paymentMethod: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Donation form submitted:", formData);
    // Mock submission
    alert("Thank you for your generous donation! (This is a mock form)");
  };

  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
              Quick Donation Form
            </h2>
            <p className="text-lg text-muted-foreground">
              Fill out the form below to complete your donation
            </p>
          </div>

          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardContent className="p-6">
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
                    <Label htmlFor="amount">Donation Amount (UGX) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="100,000"
                      required
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({ ...formData, amount: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payment">Payment Method *</Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(value) =>
                        setFormData({ ...formData, paymentMethod: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        {MOCK_DONATION_METHODS.map((method) => (
                          <SelectItem key={method.id} value={method.name}>
                            {method.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message (Optional)</Label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    placeholder="Share why you're supporting HCU..."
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
                  <Heart className="mr-2 h-5 w-5" />
                  Complete Donation
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Testimonials Section
 */
function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vision-50/50 via-background to-vision-400/30 py-20 dark:from-background dark:via-background dark:to-secondary-800/10 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 bg-gradient-to-r from-vision-700 via-vision-800 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            From Our Donors
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Hear from those making a difference
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {MOCK_DONATION_TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 border-primary/20 transition-all hover:shadow-xl">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-base">{testimonial.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {testimonial.role}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic text-muted-foreground">"{testimonial.content}"</p>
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
 * FAQ Section
 */
function FAQSection() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 bg-gradient-to-r from-vision-600 via-vision-700 to-vision-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about donating
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {MOCK_FAQ_DONATE.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="rounded-lg border-2 border-primary/20 px-6"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
            {MOCK_DONATE_CTA.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
            {MOCK_DONATE_CTA.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-white text-lg text-vision-700 shadow-xl transition-all hover:scale-105 hover:bg-white/90 hover:shadow-2xl"
              asChild
            >
              <Link href={MOCK_DONATE_CTA.primaryButton.href}>
                {MOCK_DONATE_CTA.primaryButton.text}
                <Heart className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent text-lg text-white transition-all hover:scale-105 hover:bg-white/10"
              asChild
            >
              <Link href={MOCK_DONATE_CTA.secondaryButton.href}>
                {MOCK_DONATE_CTA.secondaryButton.text}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Donate Page Component
 */
export default function DonatePage() {
  return (
    <>
      <HeroSection />
      <DonationPackagesSection />
      <PaymentMethodsSection />
      <DonationFormSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
