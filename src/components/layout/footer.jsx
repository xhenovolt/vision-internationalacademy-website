import * as React from "react";
import Link from "next/link";
import { HCU_VERSION } from "@/lib/version";

/**
 * Footer Component
 * Displays site-wide footer with version information
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-vision-200 bg-gradient-to-b from-background to-vision-50 dark:from-secondary-900 dark:to-vision-950 supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-vision-900 dark:text-vision-100">
              Vision International
            </h3>
            <p className="text-sm text-muted-foreground">
              Vision International Nursery and Primary School provides quality education, strong Islamic values, and holistic development for every learner.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-vision-900 dark:text-vision-100">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-vision-600"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="text-muted-foreground transition-colors hover:text-vision-600"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="text-muted-foreground transition-colors hover:text-vision-600"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground transition-colors hover:text-vision-600"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 text-lg font-semibold text-vision-900 dark:text-vision-100">Contact Us</h3>
            <p className="text-sm text-muted-foreground">
              Email: info@visioninternational.ac.ug
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Phone: +256 702 123 456
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Location: Kampala, Uganda
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-vision-200 dark:border-secondary-700 pt-6 text-sm text-muted-foreground md:flex-row">
          <p>
            © {currentYear} Vision International Nursery and Primary School. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-xs">
              Version <span className="font-semibold text-vision-600 dark:text-vision-400">{HCU_VERSION}</span>
            </p>
            <span className="text-muted-foreground/50">•</span>
            <p className="text-xs">
              Made with ❤️ by{" "}
              <a
                href="https://xhenvolt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-vision-600 dark:text-vision-400 transition-colors hover:text-vision-700"
              >
                Xhenvolt Uganda
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
