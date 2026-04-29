import { Head } from '@inertiajs/react';
import { useMemo } from 'react';
import { DealCard, type DealCardProps } from '@/components/deal-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useGeolocation } from '@/hooks/use-geolocation';
import { haversineKm } from '@/lib/distance';

type Deal = Omit<DealCardProps, 'distance_km'> & {
    description: string;
    available_until: string;
    restaurant: DealCardProps['restaurant'] & {
        latitude: number;
        longitude: number;
    };
};

type Props = {
    deals: Deal[];
};

export default function DealsIndex({ deals }: Props) {
    const geolocation = useGeolocation();

    const sortedDeals = useMemo<DealCardProps[]>(() => {
        const enriched = deals.map((deal) => {
            const distance_km = geolocation.coords
                ? haversineKm(geolocation.coords, {
                      latitude: deal.restaurant.latitude,
                      longitude: deal.restaurant.longitude,
                  })
                : null;
            return { ...deal, distance_km };
        });

        if (geolocation.coords) {
            enriched.sort((a, b) => (a.distance_km ?? Infinity) - (b.distance_km ?? Infinity));
        }

        return enriched;
    }, [deals, geolocation.coords]);

    return (
        <>
            <Head title="Deals near you" />

            <div className="space-y-4 p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Hungry?</h1>
                    <p className="text-sm text-muted-foreground">
                        {geolocationMessage(geolocation.status)}
                    </p>
                </div>

                {geolocation.status === 'pending' && (
                    <div className="space-y-4">
                        {[0, 1, 2].map((i) => (
                            <Skeleton key={i} className="h-64 w-full rounded-2xl" />
                        ))}
                    </div>
                )}

                {geolocation.status !== 'pending' && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {sortedDeals.map((deal) => (
                            <DealCard key={deal.slug} {...deal} />
                        ))}
                    </div>
                )}

                {geolocation.status !== 'pending' && sortedDeals.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        No deals available right now. Check back later!
                    </div>
                )}
            </div>
        </>
    );
}

function geolocationMessage(status: string): string {
    switch (status) {
        case 'pending':
            return 'Finding deals near you…';
        case 'granted':
            return 'Sorted by distance from you.';
        case 'denied':
            return 'Location off — showing all deals. Enable location to sort by distance.';
        case 'unsupported':
            return 'Showing all deals.';
        default:
            return 'Today\'s deals, served fresh.';
    }
}
