"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  LayoutDashboard,
  Truck,
  Package,
  Users,
  FileText,
  Wrench,
  CreditCard,
  ClipboardList,
  ClipboardCheck,
  Warehouse,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  LogOut,
} from "lucide-react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Painel Administrativo",
    route: "/admin/dashboard",
  },
  {
    icon: Truck,
    label: "Fornecedores",
    route: "/admin/dashboard/fornecedores",
  },
  { icon: Package, label: "Produtos", route: "/admin/dashboard/produtos" },
  { icon: Users, label: "Clientes", route: "/admin/dashboard/clientes" },
  {
    icon: FileText,
    label: "Entradas de NF",
    route: "/admin/dashboard/entradas-nf",
  },
  { icon: Wrench, label: "Serviços", route: "/admin/dashboard/servicos" },
  {
    icon: CreditCard,
    label: "Formas de Pagamento",
    route: "/admin/dashboard/formas-pagamento",
  },
  {
    icon: ClipboardList,
    label: "Orçamentos",
    route: "/admin/dashboard/orcamentos",
  },
  {
    icon: ClipboardCheck,
    label: "Ordens de Serviço",
    route: "/admin/dashboard/ordens-servico",
  },
  { icon: Warehouse, label: "Estoque", route: "/admin/dashboard/estoque" },
  { icon: ShoppingCart, label: "Vendas", route: "/admin/dashboard/vendas" },
  {
    icon: TrendingDown,
    label: "Contas a Pagar",
    route: "/admin/dashboard/contas-pagar",
  },
  {
    icon: TrendingUp,
    label: "Contas a Receber",
    route: "/admin/dashboard/contas-receber",
  },
  { icon: LogOut, label: "Sair", route: "/login" },
];

export function SidebarComponent() {
  const { state } = useSidebar();
  const isMobile = useIsMobile();
  const router = useRouter();
  const pathname = usePathname();

  const isCollapsed = isMobile ? false : state === "collapsed";

  const handleNavigation = (route: string) => {
    router.push(route);
  };

  const isActiveRoute = (route: string) => {
    if (route === "/admin/dashboard") {
      return pathname === "/admin/dashboard";
    }
    return pathname === route;
  };

  return (
    <Sidebar className="bg-white border-r" collapsible="icon">
      {/* Header */}
      <SidebarHeader className="border-b border-gray-200 p-3">
        <div className="flex items-center justify-center">
          {isCollapsed ? (
            <Image
              src="/assets/logos/logo-mini-whitelabel.png"
              alt="Logo Mini"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          ) : (
            <Image
              src="/assets/logos/logo-whitelabel.png"
              alt="Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          )}
        </div>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu
              className={`transition-all duration-300 ease-in-out ${
                isCollapsed ? "py-4 space-y-2" : "py-4 pl-3 pr-3"
              }`}
            >
              {menuItems.map(({ icon: Icon, label, route }) => {
                const isActive = isActiveRoute(route);
                return (
                  <SidebarMenuItem
                    key={label}
                    className={isCollapsed ? "flex justify-center" : ""}
                  >
                    {isCollapsed ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <SidebarMenuButton
                            onClick={() => handleNavigation(route)}
                            className={`cursor-pointer transition-colors duration-200 flex items-center justify-center w-10 h-10 p-0 mx-auto ${
                              isActive
                                ? "bg-[#4B49AC] text-white hover:bg-[#4B49AC] hover:text-white"
                                : "hover:bg-[#4B49AC] hover:text-white"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </SidebarMenuButton>
                        </TooltipTrigger>
                        <TooltipContent
                          side="right"
                          className="font-medium bg-[#4B49AC] text-white border-[#4B49AC]"
                        >
                          {label}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <SidebarMenuButton
                        onClick={() => handleNavigation(route)}
                        className={`cursor-pointer transition-colors duration-200 w-full h-10 flex items-center justify-start px-3 ${
                          isActive
                            ? "bg-[#4B49AC] text-white hover:bg-[#4B49AC] hover:text-white"
                            : "hover:bg-[#4B49AC] hover:text-white"
                        }`}
                      >
                        <Icon className="w-5 h-5 mr-2" />
                        {label}
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
