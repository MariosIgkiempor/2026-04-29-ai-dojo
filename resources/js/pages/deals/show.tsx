import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, Clock, MapPin, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { formatEuros, PriceDisplay } from '@/components/price-display';
import { purchase as dealsPurchase, index as dealsIndex } from '@/routes/deals';

type Deal = {
    id: number;
    slug: string;
    title: string;
    description: string;
    image_url: string;
    original_price_cents: number;
    deal_price_cents: number;
    available_until: string;
    quantity_remaining: number;
    quantity_total: number;
    is_available: boolean;
    restaurant: {
        name: string;
        cuisine: string;
        neighborhood: string;
        address: string;
    };
};

type Props = {
    deal: Deal;
};

export default function DealShow({ deal }: Props) {
    const cutoff = new Date(deal.available_until).toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
    });

    return (
        <>
            <Head title={deal.title} />

            <div className="relative">
                <Link
                    href={dealsIndex().url}
                    className="absolute left-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-background/80 backdrop-blur"
                >
                    <ArrowLeft className="size-5" />
                </Link>
                <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                    <img src={deal.image_url} alt={deal.title} className="size-full object-cover" />
                </div>
            </div>

            <div className="space-y-6 p-4">
                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Utensils className="size-4" />
                        <span className="font-medium text-foreground">{deal.restaurant.name}</span>
                        <span>·</span>
                        <span>{deal.restaurant.cuisine}</span>
                    </div>
                    <h1 className="text-2xl font-bold leading-tight">{deal.title}</h1>
                    <PriceDisplay
                        originalCents={deal.original_price_cents}
                        dealCents={deal.deal_price_cents}
                        size="lg"
                    />
                </div>

                <p className="text-sm leading-relaxed text-foreground/90">{deal.description}</p>

                <div className="space-y-3 rounded-2xl border border-border/60 bg-card p-4">
                    <div className="flex items-start gap-3 text-sm">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <div>
                            <div className="font-medium">{deal.restaurant.neighborhood}</div>
                            <div className="text-muted-foreground">{deal.restaurant.address}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                        <Clock className="size-4 shrink-0 text-muted-foreground" />
                        <span>
                            Available until <span className="font-medium text-foreground">{cutoff}</span>
                            {' · '}
                            <span className="font-medium text-foreground">{deal.quantity_remaining}</span>{' '}
                            of {deal.quantity_total} left
                        </span>
                    </div>
                </div>
            </div>

            <div className="fixed inset-x-0 bottom-16 z-20 border-t border-border/60 bg-background/95 px-4 py-3 backdrop-blur md:bottom-0">
                <div className="mx-auto w-full max-w-md md:max-w-2xl">
                    <Form {...dealsPurchase.form(deal.slug)} options={{ preserveScroll: false }}>
                        {({ processing }) => (
                            <Button
                                type="submit"
                                size="lg"
                                disabled={processing || !deal.is_available}
                                className="h-14 w-full text-base"
                                data-test="pay-button"
                            >
                                {processing && <Spinner />}
                                {deal.is_available
                                    ? `Pay ${formatEuros(deal.deal_price_cents)}`
                                    : 'Sold out'}
                            </Button>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}
