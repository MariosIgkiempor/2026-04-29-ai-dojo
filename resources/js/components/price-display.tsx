type Props = {
    originalCents: number;
    dealCents: number;
    size?: 'sm' | 'lg';
};

export function PriceDisplay({ originalCents, dealCents, size = 'sm' }: Props) {
    const savingsPercent = Math.round(((originalCents - dealCents) / originalCents) * 100);

    const dealClasses = size === 'lg' ? 'text-3xl font-bold' : 'text-xl font-bold';
    const originalClasses = size === 'lg' ? 'text-base' : 'text-sm';

    return (
        <div className="flex items-baseline gap-2">
            <span className={`text-foreground ${dealClasses}`}>{formatEuros(dealCents)}</span>
            <span className={`text-muted-foreground line-through ${originalClasses}`}>
                {formatEuros(originalCents)}
            </span>
            <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                -{savingsPercent}%
            </span>
        </div>
    );
}

export function formatEuros(cents: number): string {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
    }).format(cents / 100);
}
