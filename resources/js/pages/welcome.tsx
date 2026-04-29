import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, Clock3, MapPin, Sparkles } from 'lucide-react';
import { login, register } from '@/routes';
import { index as dealsIndex } from '@/routes/deals';

type FeaturedDeal = {
    title: string;
    image: string;
    restaurant: string;
    cuisine: string;
    neighborhood: string;
    priceCents: number;
    originalCents: number;
    accent: 'tomato' | 'basil' | 'saffron' | 'lavender';
    closesAt: string;
};

const FEATURED: FeaturedDeal[] = [
    {
        title: 'Pizza Margherita & glass of Chianti',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
        restaurant: 'Chez Mario',
        cuisine: 'Italian',
        neighborhood: 'Le Marais',
        priceCents: 1200,
        originalCents: 2400,
        accent: 'tomato',
        closesAt: '21:30',
    },
    {
        title: 'Tonkotsu ramen with handmade gyoza',
        image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=800&q=80',
        restaurant: 'Sakura Ramen',
        cuisine: 'Japanese',
        neighborhood: 'Latin Quarter',
        priceCents: 1100,
        originalCents: 2200,
        accent: 'basil',
        closesAt: '22:00',
    },
    {
        title: 'Plat du jour & café gourmand',
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
        restaurant: 'Le Bistrot du Coin',
        cuisine: 'French',
        neighborhood: 'Saint-Germain',
        priceCents: 1500,
        originalCents: 2800,
        accent: 'saffron',
        closesAt: '20:45',
    },
];

const CUISINES = [
    'Italian',
    'Japanese',
    'Levantine',
    'French',
    'Vietnamese',
    'Mexican',
    'Korean',
    'Greek',
    'Thai',
    'Iberian',
    'Lebanese',
    'Ethiopian',
];

const TICKER = [
    { label: '47 kitchens open', dot: 'basil' as const },
    { label: '12 plates under €10', dot: 'saffron' as const },
    { label: 'Last call · 19:42', dot: 'tomato' as const },
    { label: 'Tonight only · Le Marais', dot: 'lavender' as const },
];

const accentClasses: Record<FeaturedDeal['accent'], string> = {
    tomato: 'bg-tomato text-white',
    basil: 'bg-basil text-white',
    saffron: 'bg-saffron text-ink',
    lavender: 'bg-lavender text-ink',
};

const dotClasses: Record<'basil' | 'saffron' | 'tomato' | 'lavender', string> =
    {
        basil: 'bg-basil',
        saffron: 'bg-saffron',
        tomato: 'bg-tomato',
        lavender: 'bg-lavender-deep',
    };

function formatPrice(cents: number) {
    return `€${(cents / 100).toFixed(2).replace('.', ',')}`;
}

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;
    const ctaHref = auth.user ? dealsIndex().url : register().url;
    const ctaLabel = auth.user
        ? 'Browse tonight’s table'
        : 'Claim a half-price seat';

    return (
        <>
            <Head title="Demi · Half-price plates, before they're gone">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=fraunces:400,500,600,700|plus-jakarta-sans:400,500,600,700"
                    rel="stylesheet"
                />
                <meta
                    name="description"
                    content="Demi — half-price plates from Paris's best kitchens, before they close for the night."
                />
            </Head>

            <div className="relative min-h-screen overflow-hidden bg-cream font-sans text-ink antialiased dark:bg-ink dark:text-cream">
                <BackdropFlourish />
                <div className="demi-grain absolute inset-0" aria-hidden />

                <div className="relative">
                    <TopRibbon />
                    <Header
                        loggedIn={Boolean(auth.user)}
                        canRegister={canRegister}
                    />

                    <Hero ctaHref={ctaHref} ctaLabel={ctaLabel} />

                    <Ticker />

                    <CuisineMarquee />

                    <Manifesto />

                    <FeaturedSpread />

                    <HowItWorks />

                    <ClosingCta ctaHref={ctaHref} ctaLabel={ctaLabel} />

                    <Footer />
                </div>
            </div>
        </>
    );
}

function BackdropFlourish() {
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-lavender/40 blur-[110px] dark:bg-lavender/20" />
            <div className="absolute top-[34rem] right-[-12rem] h-[34rem] w-[34rem] rounded-full bg-saffron/20 blur-[120px] dark:bg-saffron/10" />
            <div className="absolute bottom-[-12rem] left-1/3 h-[36rem] w-[36rem] rounded-full bg-tomato/15 blur-[120px] dark:bg-tomato/10" />
        </div>
    );
}

function TopRibbon() {
    return (
        <div className="border-b border-ink/10 bg-ink text-cream dark:border-cream/10 dark:bg-cream dark:text-ink">
            <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-6 py-2 text-[11px] tracking-[0.18em] uppercase lg:px-12">
                <span className="flex items-center gap-2 opacity-80">
                    <span className="demi-pulse inline-block size-1.5 rounded-full bg-tomato" />
                    Live · Paris ·{' '}
                    <span className="hidden sm:inline">Service du soir</span>
                </span>
                <span className="hidden items-center gap-6 opacity-70 md:flex">
                    <span>Est. MMXXVI</span>
                    <span>Issue №247</span>
                    <span>Le journal des assiettes</span>
                </span>
                <span className="opacity-80">
                    47 kitchens open ·{' '}
                    <span className="font-display italic">à table</span>
                </span>
            </div>
        </div>
    );
}

function Header({
    loggedIn,
    canRegister,
}: {
    loggedIn: boolean;
    canRegister: boolean;
}) {
    return (
        <header className="relative z-10">
            <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-6 py-6 lg:px-12 lg:py-8">
                <Link
                    href="/"
                    className="group flex items-baseline gap-2"
                    aria-label="Demi"
                >
                    <span className="font-display text-3xl font-semibold tracking-tight">
                        Demi
                    </span>
                    <span className="hidden font-display text-3xl font-light text-lavender-deep italic transition-transform group-hover:translate-x-0.5 sm:inline">
                        ·
                    </span>
                    <span className="hidden text-[11px] tracking-[0.22em] text-ink/60 uppercase sm:inline dark:text-cream/60">
                        Half plates · Paris
                    </span>
                </Link>

                <nav className="hidden items-center gap-8 text-sm text-ink/70 md:flex dark:text-cream/70">
                    <a
                        href="#how"
                        className="transition-colors hover:text-ink dark:hover:text-cream"
                    >
                        How it works
                    </a>
                    <a
                        href="#tonight"
                        className="transition-colors hover:text-ink dark:hover:text-cream"
                    >
                        Tonight
                    </a>
                    <a
                        href="#manifesto"
                        className="transition-colors hover:text-ink dark:hover:text-cream"
                    >
                        Manifesto
                    </a>
                </nav>

                <div className="flex items-center gap-2">
                    {loggedIn ? (
                        <Link
                            href={dealsIndex().url}
                            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5 dark:bg-cream dark:text-ink"
                        >
                            Browse tonight
                            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={login().url}
                                className="hidden rounded-full px-4 py-2 text-sm text-ink/80 transition-colors hover:text-ink sm:inline-block dark:text-cream/80 dark:hover:text-cream"
                            >
                                Sign in
                            </Link>
                            {canRegister && (
                                <Link
                                    href={register().url}
                                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5 dark:bg-cream dark:text-ink"
                                >
                                    Get the table
                                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </Link>
                            )}
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}

function Hero({ ctaHref, ctaLabel }: { ctaHref: string; ctaLabel: string }) {
    return (
        <section className="relative">
            <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-12 px-6 pt-8 pb-20 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-16 lg:pb-32">
                <div className="lg:col-span-7">
                    <p
                        className="demi-rise mb-8 inline-flex items-center gap-3 rounded-full border border-ink/15 bg-cream/60 px-4 py-1.5 text-[11px] tracking-[0.18em] text-ink/70 uppercase backdrop-blur dark:border-cream/15 dark:bg-ink/40 dark:text-cream/70"
                        style={{ animationDelay: '0ms' }}
                    >
                        <Sparkles className="size-3 text-lavender-deep" />
                        New issue · 29 April · No. 247
                    </p>

                    <h1
                        className="demi-rise font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.03em] text-balance"
                        style={{ animationDelay: '80ms' }}
                    >
                        À demi-prix.
                        <br />
                        <span className="font-light text-lavender-deep italic">
                            À&nbsp;table.
                        </span>
                    </h1>

                    <p
                        className="demi-rise mt-8 max-w-xl text-lg leading-relaxed text-ink/70 dark:text-cream/70"
                        style={{ animationDelay: '180ms' }}
                    >
                        Half-price plates from Paris's most loved kitchens — in
                        the last hour before they close. Beautiful food. Honest
                        prices. Less waste in the bin.
                    </p>

                    <div
                        className="demi-rise mt-10 flex flex-wrap items-center gap-4"
                        style={{ animationDelay: '260ms' }}
                    >
                        <Link
                            href={ctaHref}
                            className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-base font-medium text-cream shadow-[0_8px_30px_-12px_rgb(35_38_70/0.55)] transition-transform hover:-translate-y-0.5 dark:bg-cream dark:text-ink"
                        >
                            {ctaLabel}
                            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                        <a
                            href="#tonight"
                            className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream/40 px-6 py-4 text-base font-medium text-ink backdrop-blur-sm transition-colors hover:bg-cream dark:border-cream/20 dark:bg-ink/40 dark:text-cream dark:hover:bg-ink/70"
                        >
                            See tonight's plates
                            <span className="font-display text-lavender-deep italic">
                                →
                            </span>
                        </a>
                    </div>

                    <dl
                        className="demi-rise mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/15 pt-8 dark:border-cream/15"
                        style={{ animationDelay: '360ms' }}
                    >
                        <div>
                            <dt className="text-[10px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                                Kitchens
                            </dt>
                            <dd className="mt-1 font-display text-3xl">312</dd>
                        </div>
                        <div>
                            <dt className="text-[10px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                                Plates saved
                            </dt>
                            <dd className="mt-1 font-display text-3xl">48k</dd>
                        </div>
                        <div>
                            <dt className="text-[10px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                                Avg. saving
                            </dt>
                            <dd className="mt-1 font-display text-3xl">52%</dd>
                        </div>
                    </dl>
                </div>

                <div className="relative lg:col-span-5">
                    <HeroCardStack />
                </div>
            </div>
        </section>
    );
}

function HeroCardStack() {
    return (
        <div className="relative mx-auto h-[34rem] w-full max-w-md sm:h-[36rem] lg:h-[44rem]">
            <div className="absolute -top-2 right-2 z-30 hidden rotate-[8deg] flex-col items-center justify-center rounded-full border border-ink/30 bg-cream px-3 py-3 text-center font-display text-[10px] tracking-[0.18em] text-ink uppercase shadow-sm sm:flex dark:border-cream/30 dark:bg-ink dark:text-cream">
                <span>Last</span>
                <span>call</span>
            </div>

            <div className="demi-float-1 absolute top-12 left-2 z-10 w-64 rotate-[-5deg]">
                <DealMiniCard deal={FEATURED[2]} badge="20:45" />
            </div>

            <div className="demi-float-3 absolute top-32 right-0 z-20 w-72">
                <DealMiniCard deal={FEATURED[1]} badge="22:00" />
            </div>

            <div className="demi-float-2 absolute bottom-0 left-1/2 z-30 w-72 -translate-x-1/2">
                <DealMiniCard deal={FEATURED[0]} badge="21:30" primary />
            </div>
        </div>
    );
}

function DealMiniCard({
    deal,
    badge,
    primary = false,
}: {
    deal: FeaturedDeal;
    badge: string;
    primary?: boolean;
}) {
    return (
        <article
            className={
                'overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_30px_60px_-30px_rgb(35_38_70/0.4)] transition-transform dark:border-cream/10' +
                (primary ? ' ring-1 ring-lavender/60' : '')
            }
        >
            <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                <img
                    src={deal.image}
                    alt={deal.title}
                    className="size-full object-cover"
                    loading="lazy"
                />
                <span
                    className={
                        'absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.15em] uppercase ' +
                        accentClasses[deal.accent]
                    }
                >
                    <Clock3 className="size-3" />
                    Closes {badge}
                </span>
                <span className="absolute right-3 bottom-3 rounded-full bg-cream/95 px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm">
                    −50%
                </span>
            </div>
            <div className="space-y-2 px-4 py-4">
                <p className="text-[10px] tracking-[0.18em] text-ink/55 uppercase dark:text-cream/55">
                    {deal.restaurant} · {deal.neighborhood}
                </p>
                <h3 className="font-display text-lg leading-tight text-ink dark:text-cream">
                    {deal.title}
                </h3>
                <div className="flex items-baseline gap-2 pt-1">
                    <span className="font-display text-2xl text-ink dark:text-cream">
                        {formatPrice(deal.priceCents)}
                    </span>
                    <span className="text-sm text-ink/45 line-through dark:text-cream/45">
                        {formatPrice(deal.originalCents)}
                    </span>
                </div>
            </div>
        </article>
    );
}

function Ticker() {
    return (
        <div className="relative border-y border-ink/10 bg-cream/60 backdrop-blur-sm dark:border-cream/10 dark:bg-ink/40">
            <div className="mx-auto flex max-w-[88rem] flex-wrap items-center gap-x-10 gap-y-3 px-6 py-5 text-sm lg:px-12">
                <span className="flex items-center gap-2 font-display text-ink/80 italic dark:text-cream/80">
                    Right now
                    <span className="font-sans text-[10px] tracking-[0.22em] text-ink/40 uppercase not-italic dark:text-cream/40">
                        — in Paris
                    </span>
                </span>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                    {TICKER.map((item) => (
                        <li
                            key={item.label}
                            className="flex items-center gap-2 text-ink/70 dark:text-cream/70"
                        >
                            <span
                                className={
                                    'demi-pulse size-1.5 rounded-full ' +
                                    dotClasses[item.dot]
                                }
                            />
                            {item.label}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function CuisineMarquee() {
    const items = [...CUISINES, ...CUISINES];

    return (
        <div className="relative overflow-hidden border-b border-ink/10 bg-ink py-7 text-cream dark:border-cream/10 dark:bg-cream dark:text-ink">
            <div className="demi-marquee flex w-max items-center gap-12 font-display text-3xl tracking-tight whitespace-nowrap md:text-4xl">
                {items.map((cuisine, i) => (
                    <span key={i} className="flex items-center gap-12">
                        <span
                            className={
                                i % 3 === 0
                                    ? 'text-lavender italic'
                                    : i % 3 === 1
                                      ? 'text-cream dark:text-ink'
                                      : 'text-saffron italic'
                            }
                        >
                            {cuisine}
                        </span>
                        <span className="size-1.5 rounded-full bg-cream/40 dark:bg-ink/40" />
                    </span>
                ))}
            </div>
        </div>
    );
}

function Manifesto() {
    return (
        <section
            id="manifesto"
            className="relative mx-auto max-w-[88rem] px-6 py-24 lg:px-12 lg:py-36"
        >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-3">
                    <p className="text-[11px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                        ¶ Manifesto
                    </p>
                    <p className="mt-3 font-display text-2xl text-lavender-deep italic">
                        On waste &amp;
                        <br />
                        beautiful food.
                    </p>
                </div>

                <blockquote className="lg:col-span-9">
                    <p className="font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.15] tracking-[-0.01em] text-balance text-ink dark:text-cream">
                        We don't believe a perfectly good plate of pasta should
                        end up in the bin because the kitchen{' '}
                        <span className="text-lavender-deep italic">
                            stops serving at ten.
                        </span>{' '}
                        Demi sells the last hour of the menu — half price, no
                        haggling, no apologies. The chefs get a clean close. You
                        get dinner. The planet gets a break.
                    </p>
                    <footer className="mt-10 flex items-center gap-4 text-sm text-ink/60 dark:text-cream/60">
                        <span className="block h-px w-10 bg-ink/40 dark:bg-cream/40" />
                        <span>The editors, Paris · 11ᵉ</span>
                    </footer>
                </blockquote>
            </div>
        </section>
    );
}

function FeaturedSpread() {
    return (
        <section
            id="tonight"
            className="relative bg-ink py-24 text-cream lg:py-32 dark:bg-cream dark:text-ink"
        >
            <div className="mx-auto max-w-[88rem] px-6 lg:px-12">
                <div className="flex flex-wrap items-end justify-between gap-6 border-b border-cream/15 pb-8 dark:border-ink/15">
                    <div>
                        <p className="text-[11px] tracking-[0.22em] text-cream/55 uppercase dark:text-ink/55">
                            Tonight's spread
                        </p>
                        <h2 className="mt-2 font-display text-4xl tracking-tight md:text-6xl">
                            What's on the table —{' '}
                            <span className="text-lavender italic">
                                hot off the pass.
                            </span>
                        </h2>
                    </div>
                    <Link
                        href={dealsIndex().url}
                        className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm transition-colors hover:bg-cream hover:text-ink dark:border-ink/25 dark:hover:bg-ink dark:hover:text-cream"
                    >
                        See the full menu
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {FEATURED.map((deal, i) => (
                        <FeatureCard
                            key={deal.title}
                            deal={deal}
                            index={i + 1}
                        />
                    ))}
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-3 text-sm text-cream/65 dark:text-ink/65">
                    <span className="flex items-center gap-2">
                        <MapPin className="size-4 text-lavender" />
                        Within 1.4 km of you
                    </span>
                    <span className="flex items-center gap-2">
                        <Clock3 className="size-4 text-lavender" />
                        Updated every 60 seconds
                    </span>
                    <span className="font-display italic">
                        — pas mal, hein?
                    </span>
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ deal, index }: { deal: FeaturedDeal; index: number }) {
    return (
        <article className="group relative overflow-hidden rounded-3xl bg-cream text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)] transition-transform hover:-translate-y-1 dark:bg-ink dark:text-cream">
            <div className="absolute top-4 left-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-ink/85 font-display text-sm text-cream backdrop-blur-sm dark:bg-cream/85 dark:text-ink">
                {String(index).padStart(2, '0')}
            </div>
            <div className="relative aspect-[5/4] overflow-hidden">
                <img
                    src={deal.image}
                    alt={deal.title}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                />
                <span
                    className={
                        'absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase ' +
                        accentClasses[deal.accent]
                    }
                >
                    <Clock3 className="size-3" />
                    Closes {deal.closesAt}
                </span>
            </div>
            <div className="space-y-3 px-6 py-6">
                <p className="text-[10px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                    {deal.restaurant} · {deal.cuisine} · {deal.neighborhood}
                </p>
                <h3 className="font-display text-2xl leading-tight">
                    {deal.title}
                </h3>
                <div className="flex items-baseline justify-between border-t border-ink/10 pt-4 dark:border-cream/10">
                    <div className="flex items-baseline gap-3">
                        <span className="font-display text-3xl">
                            {formatPrice(deal.priceCents)}
                        </span>
                        <span className="text-sm text-ink/40 line-through dark:text-cream/40">
                            {formatPrice(deal.originalCents)}
                        </span>
                    </div>
                    <span className="rounded-full bg-lavender/40 px-3 py-1 text-xs font-medium text-ink dark:bg-lavender/30 dark:text-cream">
                        −
                        {Math.round(
                            (1 - deal.priceCents / deal.originalCents) * 100,
                        )}
                        %
                    </span>
                </div>
            </div>
        </article>
    );
}

function HowItWorks() {
    const steps = [
        {
            kicker: 'Find',
            title: 'Open Demi at dusk.',
            body: "Tonight's menus arrive at 18:00. Sorted by walking distance, ordered by what closes first.",
        },
        {
            kicker: 'Reserve',
            title: 'Tap the plate you want.',
            body: 'One seat, one tap. We hold the dish for you for fifteen minutes — long enough to walk over.',
        },
        {
            kicker: 'Eat',
            title: 'Sit down. Enjoy. Leave full.',
            body: "Show the kitchen your code. Pay nothing — it's already done. Tip the chef. Tell a friend.",
        },
    ];

    return (
        <section id="how" className="relative">
            <div className="mx-auto max-w-[88rem] px-6 py-24 lg:px-12 lg:py-36">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-[11px] tracking-[0.22em] text-ink/55 uppercase dark:text-cream/55">
                            ¶ How it works
                        </p>
                        <h2 className="mt-2 font-display text-4xl tracking-tight md:text-6xl">
                            Three small acts,
                            <br />
                            <span className="text-lavender-deep italic">
                                one good dinner.
                            </span>
                        </h2>
                    </div>
                    <p className="max-w-md text-base text-ink/65 dark:text-cream/65">
                        We've kept the choreography simple. Demi is a kitchen,
                        a menu and a clock — all on your phone.
                    </p>
                </div>

                <ol className="mt-14 grid grid-cols-1 gap-px bg-ink/10 lg:grid-cols-3 dark:bg-cream/10">
                    {steps.map((step, i) => (
                        <li
                            key={step.kicker}
                            className="relative bg-cream p-8 lg:p-10 dark:bg-ink"
                        >
                            <div className="flex items-start justify-between">
                                <span className="font-display text-7xl leading-none text-lavender-deep md:text-8xl">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] tracking-[0.22em] text-ink/65 uppercase dark:border-cream/15 dark:text-cream/65">
                                    {step.kicker}
                                </span>
                            </div>
                            <h3 className="mt-10 font-display text-2xl leading-tight md:text-3xl">
                                {step.title}
                            </h3>
                            <p className="mt-4 text-base text-ink/65 dark:text-cream/65">
                                {step.body}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

function ClosingCta({
    ctaHref,
    ctaLabel,
}: {
    ctaHref: string;
    ctaLabel: string;
}) {
    return (
        <section className="relative px-6 pb-20 lg:px-12 lg:pb-32">
            <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[2.5rem] bg-lavender p-10 text-ink shadow-[0_40px_80px_-40px_rgb(124_114_232/0.45)] md:p-16 lg:p-20">
                <div
                    aria-hidden
                    className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-cream/40 blur-3xl"
                />
                <div
                    aria-hidden
                    className="absolute -bottom-24 -left-12 h-[24rem] w-[24rem] rounded-full bg-saffron/40 blur-3xl"
                />

                <div className="relative grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <p className="text-[11px] tracking-[0.22em] text-ink/65 uppercase">
                            ¶ Bon appétit
                        </p>
                        <h2 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl lg:text-[6.5rem]">
                            Dinner's
                            <br />
                            <span className="italic">half off.</span>
                            <br />
                            Bring an{' '}
                            <span className="text-cream italic">appetite.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-4 lg:pl-6">
                        <p className="max-w-sm text-base text-ink/75">
                            Sign up in thirty seconds and the next plate that
                            opens within walking distance is yours for half.
                        </p>
                        <Link
                            href={ctaHref}
                            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-base font-medium text-cream transition-transform hover:-translate-y-0.5"
                        >
                            {ctaLabel}
                            <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                        <p className="mt-4 text-xs text-ink/55">
                            Free. No subscription. No card to start.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-ink/10 bg-cream py-12 dark:border-cream/10 dark:bg-ink">
            <div className="mx-auto flex max-w-[88rem] flex-col gap-8 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-12">
                <div>
                    <p className="font-display text-3xl font-semibold tracking-tight">
                        Demi.
                        <span className="font-light text-lavender-deep italic">
                            {' '}
                            Half plates, full tables.
                        </span>
                    </p>
                    <p className="mt-3 max-w-md text-sm text-ink/55 dark:text-cream/55">
                        A small Parisian project. Built with respect for chefs,
                        diners and the planet — in that order.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-8 text-sm text-ink/65 sm:grid-cols-3 dark:text-cream/65">
                    <div>
                        <p className="text-[10px] tracking-[0.22em] text-ink/40 uppercase dark:text-cream/40">
                            Eat
                        </p>
                        <ul className="mt-3 space-y-1.5">
                            <li>
                                <Link href={dealsIndex().url}>
                                    Tonight's plates
                                </Link>
                            </li>
                            <li>
                                <a href="#manifesto">Manifesto</a>
                            </li>
                            <li>
                                <a href="#how">How it works</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-[10px] tracking-[0.22em] text-ink/40 uppercase dark:text-cream/40">
                            Kitchen
                        </p>
                        <ul className="mt-3 space-y-1.5">
                            <li>For chefs</li>
                            <li>Press</li>
                            <li>Stories</li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-[10px] tracking-[0.22em] text-ink/40 uppercase dark:text-cream/40">
                            Talk
                        </p>
                        <ul className="mt-3 space-y-1.5">
                            <li>bonsoir@demi.paris</li>
                            <li>@demi.paris</li>
                            <li>Paris, 11ᵉ</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-10 flex max-w-[88rem] flex-wrap items-center justify-between gap-4 border-t border-ink/10 px-6 pt-6 text-xs text-ink/50 lg:px-12 dark:border-cream/10 dark:text-cream/50">
                <span>
                    © {new Date().getFullYear()} Demi · Le journal des
                    assiettes.
                </span>
                <span className="font-display italic">
                    Mangez bien. Jetez moins.
                </span>
            </div>
        </footer>
    );
}
