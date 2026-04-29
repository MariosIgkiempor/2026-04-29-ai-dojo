import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, Ticket } from 'lucide-react';
import { formatEuros } from '@/components/price-display';
import { Badge } from '@/components/ui/badge';
import { show as receiptsShow } from '@/routes/receipts';

type Purchase = {
    redemption_token: string;
    status: 'paid' | 'redeemed';
    price_paid_cents: number;
    paid_at: string;
    redeemed_at: string | null;
    deal: {
        title: string;
        image_url: string;
        restaurant: {
            name: string;
            neighborhood: string;
        };
    };
};

type Props = {
    purchases: Purchase[];
};

export default function PurchasesIndex({ purchases }: Props) {
    const active = purchases.filter((p) => p.status === 'paid');
    const past = purchases.filter((p) => p.status === 'redeemed');

    return (
        <>
            <Head title="My tickets" />

            <div className="space-y-6 p-4">
                <h1 className="text-2xl font-bold tracking-tight">My tickets</h1>

                {purchases.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                        No tickets yet. Browse today's deals!
                    </div>
                )}

                {active.length > 0 && (
                    <section className="space-y-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                            Active
                        </h2>
                        <ul className="space-y-3">
                            {active.map((purchase) => (
                                <PurchaseRow key={purchase.redemption_token} purchase={purchase} />
                            ))}
                        </ul>
                    </section>
                )}

                {past.length > 0 && (
                    <section className="space-y-3">
                        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                            Past
                        </h2>
                        <ul className="space-y-3">
                            {past.map((purchase) => (
                                <PurchaseRow key={purchase.redemption_token} purchase={purchase} />
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </>
    );
}

function PurchaseRow({ purchase }: { purchase: Purchase }) {
    const isRedeemed = purchase.status === 'redeemed';
    return (
        <li>
            <Link
                href={receiptsShow.url(purchase.redemption_token)}
                className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-3 transition-shadow hover:shadow-md"
            >
                <img
                    src={purchase.deal.image_url}
                    alt={purchase.deal.title}
                    className="size-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold">{purchase.deal.restaurant.name}</p>
                        {isRedeemed ? (
                            <Badge variant="secondary" className="gap-1">
                                <CheckCircle2 className="size-3" />
                                Used
                            </Badge>
                        ) : (
                            <Badge className="gap-1">
                                <Ticket className="size-3" />
                                Active
                            </Badge>
                        )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{purchase.deal.title}</p>
                    <p className="text-xs text-muted-foreground">
                        {formatEuros(purchase.price_paid_cents)} · {purchase.deal.restaurant.neighborhood}
                    </p>
                </div>
            </Link>
        </li>
    );
}
