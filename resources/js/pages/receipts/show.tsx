import { Form, Head, Link } from '@inertiajs/react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { formatEuros } from '@/components/price-display';
import { QrCode } from '@/components/qr-code';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { redeem as receiptsRedeem } from '@/routes/receipts';
import { index as dealsIndex } from '@/routes/deals';
import { index as purchasesIndex } from '@/routes/purchases';

type Purchase = {
    id: number;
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
            address: string;
            neighborhood: string;
        };
    };
};

type Props = {
    purchase: Purchase;
};

export default function ReceiptShow({ purchase }: Props) {
    if (purchase.status === 'redeemed') {
        return <RedeemedState purchase={purchase} />;
    }

    return <PaidState purchase={purchase} />;
}

function PaidState({ purchase }: Props) {
    return (
        <>
            <Head title="Your ticket" />

            <div className="space-y-6 p-4">
                <div className="space-y-2 text-center">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Ticket #{purchase.id}
                    </p>
                    <h1 className="text-2xl font-bold">{purchase.deal.restaurant.name}</h1>
                    <p className="text-sm text-muted-foreground">{purchase.deal.title}</p>
                </div>

                <div className="flex justify-center">
                    <QrCode value={purchase.redemption_token} size={240} />
                </div>

                <div className="space-y-1 text-center text-sm">
                    <p className="font-medium">Show this to staff at the restaurant</p>
                    <p className="text-muted-foreground">
                        Paid {formatEuros(purchase.price_paid_cents)} · {purchase.deal.restaurant.neighborhood}
                    </p>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card p-4 text-sm">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{purchase.deal.restaurant.address}</span>
                </div>
            </div>

            <div className="fixed inset-x-0 bottom-16 z-20 border-t border-border/60 bg-background/95 px-4 py-3 backdrop-blur md:bottom-0">
                <div className="mx-auto w-full max-w-md md:max-w-2xl">
                    <Form {...receiptsRedeem.form(purchase.redemption_token)}>
                        {({ processing }) => (
                            <Button
                                type="submit"
                                size="lg"
                                disabled={processing}
                                className="h-14 w-full text-base"
                                data-test="redeem-button"
                            >
                                {processing && <Spinner />}
                                I'm at the restaurant — Redeem
                            </Button>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}

function RedeemedState({ purchase }: Props) {
    const redeemedTime = purchase.redeemed_at
        ? new Date(purchase.redeemed_at).toLocaleTimeString('fr-FR', {
              hour: '2-digit',
              minute: '2-digit',
          })
        : '';

    return (
        <>
            <Head title="Redeemed" />

            <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 p-6 text-center">
                <div className="rounded-full bg-emerald-100 p-6 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                    <CheckCircle2 className="size-20 animate-in fade-in zoom-in duration-500" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold">Bon appétit!</h1>
                    <p className="text-base text-muted-foreground">
                        Redeemed at {redeemedTime} · {purchase.deal.restaurant.name}
                    </p>
                </div>
                <div className="flex w-full max-w-xs flex-col gap-2">
                    <Button asChild size="lg" variant="outline">
                        <Link href={purchasesIndex().url}>My tickets</Link>
                    </Button>
                    <Button asChild size="lg" variant="ghost">
                        <Link href={dealsIndex().url}>Back to deals</Link>
                    </Button>
                </div>
            </div>
        </>
    );
}
