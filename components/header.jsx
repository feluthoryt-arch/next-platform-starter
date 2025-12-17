import Link from 'next/link';

export function Header() {
    return (
        <nav className="flex items-center justify-between pt-6 pb-12 sm:pt-12 md:pb-16">
            <Link href="/" className="text-xl font-bold tracking-tight no-underline hover:opacity-100">
                AXIS STUDIO
            </Link>
        </nav>
    );
}
