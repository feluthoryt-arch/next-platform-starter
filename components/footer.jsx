export function Footer() {
    return (
        <footer className="pt-16 pb-8 sm:pt-24 sm:pb-12 border-t border-neutral-800">
            <p className="text-sm text-neutral-500">
                © {new Date().getFullYear()} Axis Studio
            </p>
        </footer>
    );
}
