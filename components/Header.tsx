"use client";

import Link from "next/link";
import { Hexagon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Hexagon className="w-6 h-6 text-zinc-900 fill-zinc-900" />
          <span className="text-xl font-bold tracking-tight text-zinc-900">
            Vectorify
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-zinc-600">
          <Link href="#features" className="hover:text-zinc-900 transition-colors">
            Recursos
          </Link>
          <Link href="#how-it-works" className="hover:text-zinc-900 transition-colors">
            Como funciona
          </Link>
          <Link href="#pricing" className="hover:text-zinc-900 transition-colors">
            Preços
          </Link>
          <Link href="#faq" className="hover:text-zinc-900 transition-colors">
            Perguntas Frequentes
          </Link>
        </nav>
        <div className="flex items-center space-x-4">
          <Link href="/tool">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Entrar
            </Button>
          </Link>
          <Link href="/tool">
            <Button>Testar grátis</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
