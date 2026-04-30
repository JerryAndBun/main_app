// utils.js （或你原来的文件名，比如 lib/utils.js）

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function ObjectValues(obj) {
  return Object.values(obj);
}