// types/product.ts
// lib/format.ts
// lib/products.ts          (replaces your earlier getProducts/getProductById)
// components/ProductCard.tsx
// components/CategoryFilter.tsx
// app/page.tsx

import { createClient } from '../supabase/server'
import { cache } from 'react'
import type {
  ProductListItem,
  ProductDetail,
  Category,
} from '@/lib/types/product'

export const getCategories = cache(async (): Promise<Category[]> => {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('id, name')
    .order('name')

  if (error) throw error
  console.log('categories: ', data)
  return data
})

export const getProducts = cache(
  async (categoryId?: number): Promise<ProductListItem[]> => {
    const supabase = await createClient()

    let query = supabase
      .from('products')
      .select(
        `
      id,
      name,
      description,
      category_id,
      categories ( id, name ),
      product_variants ( id, size_label, dimensions, price, stock )
    `
      )
      .order('name')

    if (categoryId) query = query.eq('category_id', categoryId)

    const { data, error } = await query
    if (error) throw error
    console.log('products: ', data)
    return data as unknown as ProductListItem[]
  }
)

export const getProductById = cache(
  async (productId: number): Promise<ProductDetail | null> => {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('products')
      .select(
        `
      id,
      name,
      description,
      category_id,
      categories ( id, name ),
      product_variants ( id, size_label, dimensions, price, stock ),
      product_customization_groups (
        customization_groups (
          id,
          name,
          customization_options ( id, option_value, extra_price )
        )
      )
    `
      )
      .eq('id', productId)
      .maybeSingle()

    if (error) throw error
    console.log('product w id: ', data)
    return data as unknown as ProductDetail | null
  }
)
