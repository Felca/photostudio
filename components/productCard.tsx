import Link from 'next/link'
import { formatIDR, minPrice } from '@/lib/format'
import type { ProductListItem } from '@/lib/types/product'

// Deterministic placeholder gradients per category, until real product
// photos are uploaded. Swap the background for an <Image> once you have
// photos stored (e.g. in a Supabase Storage bucket + an image_url column).
const CATEGORY_GRADIENTS: Record<string, string> = {
    'Cetak Foto': 'linear-gradient(135deg,#EDE6D6,#C9BFA4)',
    'Cetak Kanvas': 'linear-gradient(135deg,#8FA7C7,#3E5C7E)',
    Frame: 'linear-gradient(135deg,#C89B6D,#6B4A36)',
    Paket: 'linear-gradient(135deg,#C89B6D,#3E5C7E)',
}

function FrameMockup({ gradient }: { gradient: string }) {
    return (
        <div
            style={{
                background: '#E3E0D8',
                padding: 10,
                borderRadius: 3,
                boxShadow: '0 1px 2px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.08)',
            }}
        >
            <div style={{ background: '#FAFAF8', padding: 14 }}>
                <div style={{ background: gradient, width: '100%', aspectRatio: '4 / 5' }} />
            </div>
        </div>
    )
}

export default function ProductCard({ product }: { product: ProductListItem }) {
    const categoryName = product.categories?.name ?? 'Produk'
    const gradient = CATEGORY_GRADIENTS[categoryName] ?? 'linear-gradient(135deg,#E3E0D8,#C9BFA4)'
    const from = product.product_variants.length > 0 ? minPrice(product.product_variants) : null
    const lowStock =
        product.product_variants.length > 0 &&
        Math.min(...product.product_variants.map((v) => v.stock)) <= 10 &&
        Math.min(...product.product_variants.map((v) => v.stock)) > 0

    return (
        <Link href={`/products/${product.id}`} className="block group">
            <FrameMockup gradient={gradient} />
            <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                    <p
                        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: '0.08em' }}
                        className="uppercase text-stone-500"
                    >
                        {categoryName}
                    </p>
                    <h3
                        style={{ fontFamily: "'Fraunces', serif" }}
                        className="text-lg text-stone-900 mt-1 group-hover:opacity-70 transition-opacity"
                    >
                        {product.name}
                    </h3>
                    {lowStock && (
                        <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: '#C1443C' }} className="mt-1">
                            stok terbatas
                        </p>
                    )}
                </div>
                {from !== null && (
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace" }} className="text-sm text-stone-700 whitespace-nowrap pt-1">
                        mulai {formatIDR(from)}
                    </p>
                )}
            </div>
        </Link>
    )
}