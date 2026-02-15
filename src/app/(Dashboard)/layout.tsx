import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 md:bg-stone-100/50 text-stone-800 flex relative">
      <Sidebar />
      <main className="flex-1 md:pl-72 lg:pl-80 p-6 md:p-8 overflow-y-auto min-h-screen">
        {children}
      </main>
    </div>
  );
}
