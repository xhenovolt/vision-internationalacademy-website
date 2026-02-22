"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Image, Heart, Mail, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/programs", icon: Calendar, label: "Programs" },
  { href: "/events", icon: Calendar, label: "Events" },
  { href: "/media", icon: Image, label: "Media" },
  { href: "/donate", icon: Heart, label: "Donate" },
];

/**
 * Mobile Bottom Navigation Component
 * Provides easy navigation on mobile devices
 */
export function MobileBottomNav({ onMenuClick }) {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-vision-200 dark:border-secondary-700 bg-gradient-to-t from-vision-50 to-background dark:from-vision-950 dark:to-secondary-900 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 rounded-lg px-4 py-2 transition-all",
                isActive
                  ? "text-vision-600 dark:text-vision-400"
                  : "text-muted-foreground hover:text-vision-600 dark:hover:text-vision-400"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute inset-0 rounded-lg bg-vision-600/10 dark:bg-vision-400/10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
              <Icon className={cn("relative z-10 h-5 w-5")} />
              <span className="relative z-10 text-xs font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}

        <button
          onClick={onMenuClick}
          className="flex flex-col items-center justify-center gap-1 rounded-lg px-4 py-2 text-muted-foreground transition-all hover:text-vision-600 dark:hover:text-vision-400"
        >
          <Menu className="h-5 w-5" />
          <span className="text-xs font-medium">More</span>
        </button>
      </div>
    </nav>
  );
}
