export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-blsck text-white p-4">
                <h1 className="text-lg font-bold">Admin Panal</h1>
            </aside>

            <main className="flex-1 p-6 bg-gray-100">
                {children}
            </main>
        </div>
    )
}