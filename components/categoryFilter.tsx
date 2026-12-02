import Link from 'next/link'
import type { Category } from '@/lib/types/product'

export default function CategoryFilter({
    categories,
    activeCategoryId,
}: {
    categories: Category[]
    activeCategoryId?: number
}) {
    const items = [{ id: null, name: 'Semua' }, ...categories]

    return (
        <div className="flex gap-2 overflow-x-auto">
            {items.map((c) => {
                const active = c.id === activeCategoryId
                return (
                    <Link
                        key={c.name}
                        href={c.id ? `/?category=${c.id}` : '/'}
                        style={{
                            fontFamily: "'IBM Plex Mono', monospace",
                            fontSize: 12.5,
                            padding: '8px 14px',
                            borderRadius: 999,
                            border: active ? '1px solid #1C1B19' : '1px solid #E3E0D8',
                            background: active ? '#1C1B19' : '#FFFFFF',
                            color: active ? '#FAFAF8' : '#3A3A38',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {c.name}
                    </Link>
                )
            })}
        </div>
    )
}