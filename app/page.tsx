
import { getCategories, getProducts } from '@/lib/types/products'
import ProductCard from '@/components/productCard'
import CategoryFilter from '@/components/categoryFilter'

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>
}) {
    const { category } = await searchParams
    const categoryId = category ? Number(category) : undefined

    const [categories, products] = await Promise.all([
        getCategories(),
        getProducts(categoryId),
    ])

    return (
        <div style={{ background: '#FAFAF8', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            {/* header */}
            {/* <header
                className="flex items-center justify-between px-6 md:px-12 py-6"
                style={{ borderBottom: '1px solid #E3E0D8' }}
            >
                <p style={{ fontFamily: "'Fraunces', serif", fontSize: 20 }} className="text-stone-900">
                    Rafflesia Foto Studio
                </p>
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5 }} className="text-stone-500 hidden md:block">
                    Palembang
                </p>
            </header> */}

            {/* category filter */}
            <div className="px-6 md:px-12 py-5" style={{ borderBottom: '1px solid #E3E0D8' }}>
                <CategoryFilter categories={categories} activeCategoryId={categoryId} />
            </div>

            {/* hero */}
            <section className="px-6 md:px-12 py-14">
                <p
                    style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, letterSpacing: '0.1em' }}
                    className="uppercase text-stone-500"
                >
                    Cetak foto & bingkai
                </p>
                <h1
                    style={{ fontFamily: "'Fraunces', serif", lineHeight: 1.1 }}
                    className="text-3xl md:text-4xl text-stone-900 mt-3 max-w-lg"
                >
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </h1>
            </section>

            {/* product grid */}
            <section className="px-6 md:px-12 pb-24">
                {products.length === 0 ? (
                    <div className="py-20 text-center">
                        <p style={{ fontFamily: "'Fraunces', serif" }} className="text-xl text-stone-900">
                            Belum ada produk di kategori ini
                        </p>
                        <p className="text-stone-500 mt-2 text-sm">Coba pilih kategori lain di atas.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}