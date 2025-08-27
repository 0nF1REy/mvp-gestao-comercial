import { SidebarProvider } from "@/components/ui/sidebar";
import { SidebarComponent } from "@/components/sidebar/sidebar";
import { HeaderComponent } from "@/components/header/header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        {/* Sidebar */}
        <SidebarComponent />

        <div className="flex-1 flex flex-col min-h-0 w-full">
          {/* Header */}
          <HeaderComponent />

          {/* Page content */}
          <main className="flex-1 p-6 bg-gray-50 overflow-auto w-full">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
