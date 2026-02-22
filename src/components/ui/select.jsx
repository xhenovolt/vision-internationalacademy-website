"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

const Select = React.forwardRef(({ children, value, onValueChange, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative" ref={ref} {...props}>
      {React.Children.map(children, (child) => {
        if (child.type === SelectTrigger) {
          return React.cloneElement(child, { onClick: () => setOpen(!open), value });
        }
        if (child.type === SelectContent) {
          return open
            ? React.cloneElement(child, {
                onValueChange: (val) => {
                  onValueChange(val);
                  setOpen(false);
                },
              })
            : null;
        }
        return child;
      })}
    </div>
  );
});
Select.displayName = "Select";

const SelectTrigger = React.forwardRef(({ className, children, onClick, ...props }, ref) => (
  <button
    type="button"
    ref={ref}
    className={`flex h-10 w-full items-center justify-between rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className || ""}`}
    onClick={onClick}
    {...props}
  >
    {children}
    <ChevronDown className="h-4 w-4 opacity-50" />
  </button>
));
SelectTrigger.displayName = "SelectTrigger";

const SelectValue = ({ placeholder, value }) => {
  return <span className={value ? "" : "text-muted-foreground"}>{value || placeholder}</span>;
};
SelectValue.displayName = "SelectValue";

const SelectContent = React.forwardRef(({ className, children, onValueChange, ...props }, ref) => (
  <div
    ref={ref}
    className={`absolute z-50 mt-1 max-h-96 w-full overflow-auto rounded-md border-2 border-input bg-background shadow-lg ${className || ""}`}
    {...props}
  >
    {React.Children.map(children, (child) =>
      React.cloneElement(child, { onValueChange })
    )}
  </div>
));
SelectContent.displayName = "SelectContent";

const SelectItem = React.forwardRef(({ className, children, value, onValueChange, ...props }, ref) => (
  <div
    ref={ref}
    className={`relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${className || ""}`}
    onClick={() => onValueChange(value)}
    {...props}
  >
    {children}
  </div>
));
SelectItem.displayName = "SelectItem";

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
