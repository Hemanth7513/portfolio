import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge conditional Tailwind classes without specificity conflicts. */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
