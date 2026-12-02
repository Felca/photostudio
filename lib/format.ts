export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function minPrice(variants: { price: number }[]): number {
  return Math.min(...variants.map((v) => v.price))
}
