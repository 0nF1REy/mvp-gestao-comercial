"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@dominio.com.br");
  const [senha, setSenha] = useState("admin123@");
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessAlert(true);

    setTimeout(() => {
      setShowSuccessAlert(false);
      router.push("/admin/dashboard");
    }, 3000);
  };

  const isDisabled = email.trim() === "" || senha.trim() === "";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      {showSuccessAlert && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
          <Alert className="bg-green-50 border-green-200 shadow-lg">
            <AlertDescription className="text-green-800">
              Usuário {email.trim()} logado
            </AlertDescription>
          </Alert>
        </div>
      )}

      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="flex flex-col items-center">
          <div className="relative w-full h-16 mb-2">
            <Image
              src="/assets/logos/logo-whitelabel.png"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <CardTitle className="text-left w-full text-lg font-normal pt-3">
            Olá cliente Ignição Contábil Web!
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-13"
            />
            <Input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="h-13"
            />
            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 h-13 cursor-pointer"
              disabled={isDisabled}
            >
              Entrar
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center text-sm text-center">
          <p>
            Ainda não tem uma conta? Então{" "}
            <a href="#" className="text-indigo-600 hover:underline font-medium">
              entre em contato conosco!
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
