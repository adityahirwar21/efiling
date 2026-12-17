import { categories } from "./services";
import type { Category, Service } from "../types";

export const findCategory = (categoryId?: string): Category | undefined =>
  categories.find((c) => c.id === categoryId);

export const findService = (categoryId?: string, serviceId?: string): Service | undefined =>
  findCategory(categoryId)?.services.find((s) => s.id === serviceId);

export const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
