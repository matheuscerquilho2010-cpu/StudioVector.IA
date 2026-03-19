import Link from "next/link";
import { Hexagon } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <Hexagon className="w-6 h-6 text-zinc-900 fill-zinc-900" />
            <span className="text-xl font-bold tracking-tight text-zinc-900">
              Vectorify
            </span>
          </Link>
          <p className="text-sm text-zinc-500">
            Converta imagens rasterizadas para vetores SVG instantaneamente usando IA. Rápido, seguro e profissional.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-zinc-900 mb-4">Produto</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link href="/tool" className="hover:text-zinc-900">Ferramenta de Vetorização</Link></li>
            <li><Link href="#features" className="hover:text-zinc-900">Recursos</Link></li>
            <li><Link href="#pricing" className="hover:text-zinc-900">Preços</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-zinc-900 mb-4">Recursos</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link href="#" className="hover:text-zinc-900">Documentação</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Referência da API</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Blog</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Comunidade</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-zinc-900 mb-4">Empresa</h4>
          <ul className="space-y-2 text-sm text-zinc-500">
            <li><Link href="#" className="hover:text-zinc-900">Sobre Nós</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Carreiras</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Política de Privacidade</Link></li>
            <li><Link href="#" className="hover:text-zinc-900">Termos de Serviço</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-200 flex flex-col md:flex-row items-center justify-between text-sm text-zinc-500">
        <p>&copy; {new Date().getFullYear()} Vectorify Inc. Todos os direitos reservados.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-zinc-900">Twitter</Link>
          <Link href="#" className="hover:text-zinc-900">GitHub</Link>
          <Link href="#" className="hover:text-zinc-900">Discord</Link>
        </div>
      </div>
    </footer>
  );
}
