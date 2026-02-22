"use client";

import * as React from "react";
import { DesktopHeader } from "./desktop-header";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { AppDrawer } from "./app-drawer";
import { Footer } from "./footer";

/**
 * Main Layout Component
 * Provides consistent layout with header, navigation, footer, and drawer
 */
export function MainLayout({ children }) {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return (
    <>
      <DesktopHeader onMenuClick={() => setIsDrawerOpen(true)} />
      
      <main className="min-h-[calc(100vh-4rem)] pb-20 md:pb-0">
        {children}
      </main>

      <Footer />

      <MobileBottomNav onMenuClick={() => setIsDrawerOpen(true)} />
      <AppDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
}
