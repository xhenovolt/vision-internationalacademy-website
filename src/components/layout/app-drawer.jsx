"use client";

import * as React from "react";
import Link from "next/link";
import { X, Info, Users, BookOpen, Phone, Globe, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const menuItems = [
  { href: "/about", icon: Info, label: "About Us" },
  { href: "/academics", icon: Award, label: "Academics" },
  { href: "/team", icon: Users, label: "Our Team" },
  { href: "/stories", icon: BookOpen, label: "Stories" },
  { href: "/contact", icon: Phone, label: "Contact" },
  { href: "/language", icon: Globe, label: "Language" },
];

/**
 * App Drawer Component
 * Slide-in menu for additional navigation links
 */
export function AppDrawer({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] border-l border-border bg-background shadow-2xl"
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border p-6">
                <h2 className="text-lg font-semibold">Menu</h2>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    onClick={onClose}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-all hover:bg-accent"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto p-6">
                <div className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-foreground transition-all hover:bg-accent hover:text-accent-foreground"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </nav>

              {/* Footer */}
              <div className="border-t border-border p-6">
                <p className="text-sm text-muted-foreground">
                  © 2025 Vision International
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
