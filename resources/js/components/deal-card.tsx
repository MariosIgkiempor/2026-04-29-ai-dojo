import { Link } from '@inertiajs/react';
import { Flame } from 'lucide-react';
import { DistanceBadge } from '@/components/distance-badge';
import { PriceDisplay } from '@/components/price-display';
import { Badge } from '@/components/ui/badge';
import { show as dealsShow } from '@/routes/deals';

export type DealCardProps = {
    slug: string;
    title: string;
    image_url: string;
    original_price_cents: number;
    deal_price_cents: number;
    quantity_remaining: number;
    quantity_total: number;
    restaurant: {
        name: string;
        cuisine: string;
        neighborhood: string;
    };
    distance_km: number | null;
};

export function DealCard(deal: DealCardProps) {
    const lowStock = deal.quantity_remaining <= 5;

    return (
        <Link
            href={dealsShow.url(deal.slug)}
            className="group block overflow-hidden rounded-2xl border border-border/60 bg-card transition-shadow hover:shadow-md"
        >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                    src={deal.image_url}
                    alt={deal.title}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                />
                <div className="absolute right-3 top-3">
                    <DistanceBadge km={deal.distance_km} />
                </div>
                {lowStock && (
                    <div className="absolute left-3 top-3">
                        <Badge variant="destructive" className="gap-1">
                            <Flame className="size-3" />
                            {deal.quantity_remaining} left
                        </Badge>
                    </div>
                )}
            </div>
            <div className="space-y-2 p-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{deal.restaurant.name}</span>
                    <span>·</span>
                    <span>{deal.restaurant.cuisine}</span>
                    <span>·</span>
                    <span>{deal.restaurant.neighborhood}</span>
                </div>
                <h3 className="line-clamp-1 text-base font-semibold leading-tight">{deal.title}</h3>
                <PriceDisplay
                    originalCents={deal.original_price_cents}
                    dealCents={deal.deal_price_cents}
                />
            </div>
        </Link>
    );
}
