export type Category = {
  id: number
  name: string
}

export type ProductVariant = {
  id: number
  size_label: string
  dimensions: string | null
  price: number
  stock: number
}

// Shape returned by getProducts() — embedded category + variants
export type ProductListItem = {
  id: number
  name: string
  description: string | null
  category_id: number
  categories: Category | null
  product_variants: ProductVariant[]
}

// Shape returned by getProductById() — adds customization groups/options
export type ProductDetail = ProductListItem & {
  product_customization_groups: {
    customization_groups: {
      id: number
      name: string
      customization_options: {
        id: number
        option_value: string
        extra_price: number
      }[]
    }
  }[]
}
