import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Required by shadcn/ui — run `bunx shadcn@latest add <component>` to add components
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
