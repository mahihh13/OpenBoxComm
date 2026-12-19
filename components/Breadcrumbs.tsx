import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { generateBreadcrumbSchema, type BreadcrumbItem } from '@/lib/seo'
import { cn } from '@/lib/utils'

interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
  includeSchema?: boolean
}

export function Breadcrumbs({
  items,
  className,
  includeSchema = true,
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null

  const schema = includeSchema ? generateBreadcrumbSchema(items) : null

  return (
    <>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
      <nav
        aria-label="Breadcrumb"
        className={cn('mb-5 text-xs sm:text-sm text-muted-foreground', className)}
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => {
            const isLast = index === items.length - 1
            return (
              <li key={`${item.name}-${index}`} className="inline-flex items-center gap-1.5 min-w-0">
                {index > 0 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60"
                    aria-hidden="true"
                  />
                )}
                {isLast || !item.path ? (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={cn(
                      'truncate max-w-[220px] sm:max-w-[360px]',
                      isLast ? 'font-medium text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="transition-colors hover:text-foreground truncate max-w-[180px] sm:max-w-none"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
