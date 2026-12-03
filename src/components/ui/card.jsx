import { forwardRef } from "react";
import { cn } from "../../lib/utils";

const Card = forwardRef(function Card({ className, ...props }, ref) {
  return <div ref={ref} className={cn("ui-card", className)} {...props} />;
});

const CardHeader = forwardRef(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn("ui-card-header", className)} {...props} />;
});

const CardContent = forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn("ui-card-content", className)} {...props} />;
});

export { Card, CardHeader, CardContent };
