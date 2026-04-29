import { Link, usePage } from '@inertiajs/react';
import { Compass, Ticket, User as UserIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { index as dealsIndex } from '@/routes/deals';
import { index as purchasesIndex } from '@/routes/purchases';
import { edit as profileEdit } from '@/routes/profile';

type Props = {
    children: ReactNode;
};

export default function MobileLayout({ children }: Props) {
    const { url } = usePage();

    const navItems = [
        { href: dealsIndex().url, label: 'Browse', icon: Compass, match: '/deals' },
        { href: purchasesIndex().url, label: 'Tickets', icon: Ticket, match: '/me/purchases' },
        { href: profileEdit().url, label: 'Profile', icon: UserIcon, match: '/settings' },
    ];

    return (
        <div className="flex min-h-svh flex-col bg-background">
            <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
                <div className="mx-auto flex h-14 w-full max-w-md items-center justify-between px-4 md:max-w-2xl">
                    <Link href={dealsIndex().url} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                        <span className="inline-block size-2.5 rounded-full bg-primary" />
                        TableTalk
                    </Link>
                    <span className="text-xs text-muted-foreground">Deals near you</span>
                </div>
            </header>

            <main className="mx-auto w-full max-w-md flex-1 pb-24 md:max-w-2xl">{children}</main>

            <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
                <div className="mx-auto grid w-full max-w-md grid-cols-3 md:max-w-2xl">
                    {navItems.map((item) => {
                        const active = url.startsWith(item.match);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center gap-1 py-3 text-xs transition-colors ${
                                    active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                                }`}
                            >
                                <item.icon className="size-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
