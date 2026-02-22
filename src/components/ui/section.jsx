import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Section Component
 * Provides consistent spacing and container for page sections
 */
export const Section = React.forwardRef(
  ({ className, container = true, children, ...props }, ref) => {
    const content = container ? (
      <div className="container mx-auto px-4">{children}</div>
    ) : (
      children
    );

    return (
      <section
        ref={ref}
        className={cn("py-12 md:py-20", className)}
        {...props}
      >
        {content}
      </section>
    );
  }
);
Section.displayName = "Section";

/**
 * Section Header Component
 * Consistent heading style for sections
 */
export const SectionHeader = React.forwardRef(
  ({ className, title, subtitle, centered = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mb-12",
          centered && "text-center",
          className
        )}
        {...props}
      >
        {title && (
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="text-lg text-muted-foreground md:text-xl">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    );
  }
);
SectionHeader.displayName = "SectionHeader";

/**
 * Container Component
 * Max-width container with padding
 */
export const Container = React.forwardRef(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("container mx-auto px-4", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Container.displayName = "Container";
