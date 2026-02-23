import { useQuery } from "@tanstack/react-query";
import client from "../api/client";
import type { Product } from "../types";

// Ähli harytlar ýa-da kategoriýa boýunça
export const useProducts = (categoryId?: number) =>
  useQuery<Product[]>({
    queryKey: ["products", categoryId],
    queryFn: async () => {
      const url = categoryId
        ? `/products?categoryId=${categoryId}`
        : "/products";
      const { data } = await client.get(url);
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

// Subcategory boýunça
export const useProductsBySubcategory = (subcategoryId?: number) =>
  useQuery<Product[]>({
    queryKey: ["products", "sub", subcategoryId],
    queryFn: async () => {
      const { data } = await client.get(
        `/products?subcategoryId=${subcategoryId}`,
      );
      return data;
    },
    enabled: !!subcategoryId,
    staleTime: 5 * 60 * 1000,
  });

// Featured harytlar (baş sahypa üçin)
export const useFeaturedProducts = () =>
  useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const { data } = await client.get("/products?isFeatured=true");
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

// Täze harytlar
export const useNewProducts = () =>
  useQuery<Product[]>({
    queryKey: ["products", "new"],
    queryFn: async () => {
      const { data } = await client.get("/products?isNew=true");
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });

// Ýeke haryt (product detail)
export const useProduct = (id: number) =>
  useQuery<Product>({
    queryKey: ["product", id],
    queryFn: async () => {
      const { data } = await client.get(`/products/${id}`);
      return data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
