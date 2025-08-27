"use client";

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import {
  Bell,
  AlertTriangle,
  Clock,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export function HeaderComponent() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const { isMobile, setOpenMobile, setOpen } = useSidebar();

  useEffect(() => {
    setAvatarUrl(`https://i.pravatar.cc/300?u=${Math.random()}`);
  }, []);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleMobileToggle = () => {
    if (isMobile) {
      setOpenMobile(true);
      setOpen(true);
    }
  };

  return (
    <header className="flex items-center justify-between bg-white border-b px-4 h-16">
      {/* Logo mini - mobile */}
      <div className="md:hidden flex">
        <Link href="/admin/dashboard">
          <Image
            src="/assets/logos/logo-mini-whitelabel.png"
            alt="Logo Mini"
            width={32}
            height={32}
            className="w-10 h-10"
          />
        </Link>
      </div>

      {/* Sidebar Trigger */}
      <div className="md:flex hidden">
        <SidebarTrigger className="p-2 rounded-lg hover:bg-gray-100 hover:scale-105 transition-all duration-200 border border-gray-200" />
      </div>

      {/* Notificações + Avatar + Toggle */}
      <div className="flex items-center gap-6 md:pr-6 ml-auto">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative focus:outline-none">
              <Bell className="w-6 h-6 text-gray-700 hover:text-gray-900 transition-colors" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#042159] rounded-full border-2 border-white"></span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80" sideOffset={30}>
            <DropdownMenuLabel className="font-normal pt-2">
              Notificações
            </DropdownMenuLabel>

            {/* Contas a vencer */}
            <div className="p-3 hover:bg-gray-100 rounded-md transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-normal text-sm text-gray-900 mb-1">
                    Você tem contas a vencer em breve
                  </h4>
                  <p className="text-xs text-gray-600">
                    Nos próximos 10 dias você tem essas contas para pagar, fique
                    atento
                  </p>
                </div>
              </div>
            </div>

            {/* Contas vencidas */}
            <div className="p-3 hover:bg-gray-100 rounded-md transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-normal text-sm text-gray-900 mb-1">
                    Contas vencidas
                  </h4>
                  <p className="text-xs text-gray-600">
                    Por favor, verifique as seguintes contas e atualize o
                    sistema, caso tenham sido pagas ou renegociadas
                  </p>
                </div>
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Avatar com Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="focus:outline-none rounded-full ring-2 ring-transparent hover:ring-gray-200 transition-all">
              {avatarUrl && !imageError && (
                <Image
                  src={avatarUrl}
                  alt="User Avatar"
                  width={36}
                  height={36}
                  className="rounded-full border"
                  onError={handleImageError}
                />
              )}
              {(imageError || !avatarUrl) && (
                <div className="w-9 h-9 bg-gray-300 rounded-full border flex items-center justify-center">
                  <span className="text-gray-600 text-sm font-medium">U</span>
                </div>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-40 p-2 pl-4"
            sideOffset={30}
          >
            <DropdownMenuItem className="cursor-pointer flex items-center py-3">
              <Settings className="w-5 h-5 text-indigo-500" />
              <span className="text-sm">Editar Perfil</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="cursor-pointer flex items-center py-3">
              <LogOut className="w-5 h-5 text-indigo-500" />
              <span className="text-sm">Sair</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="md:hidden flex">
          <button
            onClick={handleMobileToggle}
            className="p-2 rounded-lg hover:bg-gray-100 hover:scale-105 transition-all duration-200 border border-gray-200"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
