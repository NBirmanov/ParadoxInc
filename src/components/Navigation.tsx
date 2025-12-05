'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="flex gap-6 p-4">
            <Link
                href="/documents"
                className={pathname === '/documents' ? 'active-nav' : 'nonactive-nav'}
            >
                Документы
            </Link>
            <Link
                href="/chat"
                className={pathname === '/chat' ? 'active-nav' : 'nonactive-nav'}
            >
                Чат
            </Link>
        </nav>
    );
}