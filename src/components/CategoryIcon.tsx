import {
  Car,
  Dumbbell,
  Gamepad2,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import type { ProjectCategory } from "@/data/projects";

interface CategoryIconProps {
  category: ProjectCategory;
  className?: string;
}

export function CategoryIcon({ category, className = "h-5 w-5" }: CategoryIconProps) {
  switch (category) {
    case "automotive":
      return <Car className={className} aria-hidden="true" />;
    case "fb_booking":
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case "fitness_clubs":
      return <Dumbbell className={className} aria-hidden="true" />;
    case "ecommerce":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "entertainment":
      return <Gamepad2 className={className} aria-hidden="true" />;
  }
}
