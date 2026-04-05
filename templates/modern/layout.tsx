export default function ModernLayout({
    children,
    store,
}: {
    children: React.ReactNode;
    store: any;
}) {
    return (
        <div>
            <header className="bg-black text-white p-4">
                <h1 className="text-xl font-bold">{store.name}</h1>
            </header>

            <main className="p-6">{children}</main>
        </div>
    );
}