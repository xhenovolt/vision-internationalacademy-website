"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

const Accordion = ({ type = "single", collapsible = false, className, children, ...props }) => {
  const [openItems, setOpenItems] = React.useState([]);

  const handleToggle = (value) => {
    if (type === "single") {
      setOpenItems(openItems.includes(value) ? [] : [value]);
    } else {
      setOpenItems(
        openItems.includes(value)
          ? openItems.filter((item) => item !== value)
          : [...openItems, value]
      );
    }
  };

  return (
    <div className={className} {...props}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, {
          isOpen: openItems.includes(child.props.value),
          onToggle: handleToggle,
        })
      )}
    </div>
  );
};

const AccordionItem = React.forwardRef(
  ({ className, children, value, isOpen, onToggle, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>
      {React.Children.map(children, (child) => {
        if (child.type === AccordionTrigger) {
          return React.cloneElement(child, {
            isOpen,
            onClick: () => onToggle(value),
          });
        }
        if (child.type === AccordionContent) {
          return React.cloneElement(child, { isOpen });
        }
        return child;
      })}
    </div>
  )
);
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef(
  ({ className, children, isOpen, onClick, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={`flex w-full items-center justify-between py-4 font-medium transition-all hover:underline ${className || ""}`}
      onClick={onClick}
      {...props}
    >
      {children}
      <ChevronDown
        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
          isOpen ? "rotate-180" : ""
        }`}
      />
    </button>
  )
);
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef(({ className, children, isOpen, ...props }, ref) => (
  <div
    ref={ref}
    className={`overflow-hidden transition-all ${
      isOpen ? "max-h-96 pb-4" : "max-h-0"
    } ${className || ""}`}
    {...props}
  >
    {children}
  </div>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
