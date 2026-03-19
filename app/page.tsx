import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Layers, Shield, Paintbrush } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900 font-sans">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-100 via-white to-white -z-10" />
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-8 leading-tight">
              Converta qualquer imagem para <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-600 to-zinc-900">vetores perfeitos</span> instantaneamente.
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              O Vectorify usa IA avançada para rastrear pixels e gerar arquivos SVG limpos e escaláveis a partir de seus JPGs e PNGs. Nenhum rastreamento manual necessário.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/tool">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  Começar a Vetorizar <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <p className="text-sm text-zinc-500 sm:hidden">Teste grátis. Não requer cartão de crédito.</p>
            </div>
            <p className="hidden sm:block text-sm text-zinc-500 mt-6">Teste grátis. Não requer cartão de crédito.</p>
          </div>
          
          {/* Hero Image / Demo Preview */}
          <div className="container mx-auto px-4 mt-20">
            <Link href="/tool" className="block relative w-full max-w-5xl mx-auto h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 hover:bg-zinc-100 hover:border-zinc-400 transition-all group flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-sm border border-zinc-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-500">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-zinc-800 mb-2">Envie uma imagem para vetorizar</h3>
              <p className="text-zinc-500">Arraste e solte ou clique para procurar</p>
              <div className="mt-8 flex items-center gap-4 text-sm text-zinc-400">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> JPG, PNG, WEBP</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Até 10MB</span>
              </div>
            </Link>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24 bg-zinc-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Como o Vectorify Funciona</h2>
              <p className="text-lg text-zinc-600">Três passos simples para obter gráficos vetoriais perfeitos e escaláveis a partir de qualquer imagem raster.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-zinc-200 flex items-center justify-center text-2xl font-bold text-zinc-900 mb-6">1</div>
                <h3 className="text-xl font-semibold mb-3">Enviar Imagem</h3>
                <p className="text-zinc-600">Arraste e solte seu arquivo JPG, PNG ou GIF. Suportamos imagens de alta resolução de até 10MB.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-zinc-200 flex items-center justify-center text-2xl font-bold text-zinc-900 mb-6">2</div>
                <h3 className="text-xl font-semibold mb-3">Processamento com IA</h3>
                <p className="text-zinc-600">Nossos algoritmos avançados analisam formas, cores e bordas para rastrear a imagem perfeitamente.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-zinc-200 flex items-center justify-center text-2xl font-bold text-zinc-900 mb-6">3</div>
                <h3 className="text-xl font-semibold mb-3">Baixar SVG</h3>
                <p className="text-zinc-600">Visualize o resultado, ajuste as configurações se necessário e baixe seu arquivo vetorial limpo e escalável.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Recursos Profissionais</h2>
              <p className="text-lg text-zinc-600">Tudo o que você precisa para criar gráficos vetoriais prontos para produção.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Rápido como um Raio", desc: "Obtenha suas imagens vetorizadas em segundos, não em minutos. Alimentado por infraestrutura em nuvem otimizada." },
                { icon: Layers, title: "Suporte a Cores", desc: "Preserve as cores originais ou reduza-as a uma paleta específica para resultados estilizados." },
                { icon: Paintbrush, title: "Suavização Avançada", desc: "Controle o nível de detalhes e a suavidade das curvas para obter exatamente a aparência que você deseja." },
                { icon: Shield, title: "Seguro e Privado", desc: "Suas imagens são processadas com segurança e excluídas automaticamente de nossos servidores após 24 horas." },
                { icon: CheckCircle2, title: "Remoção de Fundo", desc: "Detecte e remova automaticamente fundos sólidos durante o processo de vetorização." },
                { icon: ArrowRight, title: "Vários Formatos", desc: "Exporte para SVG, EPS, PDF ou PNG de alta resolução, dependendo das necessidades do seu projeto." },
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-white hover:shadow-md transition-shadow">
                  <feature.icon className="w-10 h-10 text-zinc-900 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-zinc-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-zinc-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Preços simples e transparentes</h2>
              <p className="text-lg text-zinc-400">Comece de graça, atualize quando precisar de mais poder.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Tier */}
              <div className="p-8 rounded-3xl bg-zinc-800 border border-zinc-700 flex flex-col">
                <h3 className="text-2xl font-semibold mb-2">Iniciante</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold">R$0</span>
                  <span className="text-zinc-400">/ para sempre</span>
                </div>
                <p className="text-zinc-400 mb-8">Perfeito para uso ocasional e testes.</p>
                <ul className="space-y-4 mb-8 flex-1">
                  {["5 imagens por dia", "Resolução padrão", "Redução básica de cores", "Suporte da comunidade"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-zinc-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/tool">
                  <Button variant="outline" className="w-full h-12 text-zinc-900 bg-white hover:bg-zinc-100 border-0">Começar</Button>
                </Link>
              </div>
              
              {/* Pro Tier */}
              <div className="p-8 rounded-3xl bg-gradient-to-b from-zinc-800 to-zinc-900 border border-zinc-600 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-white text-zinc-900 text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
                <h3 className="text-2xl font-semibold mb-2">Pro</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold">R$29</span>
                  <span className="text-zinc-400">/ mês</span>
                </div>
                <p className="text-zinc-400 mb-8">Para profissionais e usuários intensivos.</p>
                <ul className="space-y-4 mb-8 flex-1">
                  {["Imagens ilimitadas", "Processamento em alta resolução", "Controles avançados de suavização", "Remoção de fundo", "Suporte prioritário por e-mail"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/tool">
                  <Button className="w-full h-12 bg-white text-zinc-900 hover:bg-zinc-100">Assinar Agora</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Perguntas Frequentes</h2>
            </div>
            
            <div className="space-y-8">
              {[
                { q: "Quais formatos vocês suportam?", a: "Você pode enviar arquivos JPG, PNG, WEBP e GIF. Exportamos para SVG, EPS e PNG de alta resolução." },
                { q: "Meus dados estão seguros?", a: "Sim. Todas as imagens enviadas são processadas com segurança e excluídas automaticamente de nossos servidores em 24 horas." },
                { q: "Posso usar as imagens vetorizadas comercialmente?", a: "Absolutamente. Você mantém os direitos autorais totais de suas imagens originais e dos arquivos vetoriais resultantes." },
                { q: "Como funciona a vetorização com IA?", a: "Nosso sistema usa modelos de aprendizado de máquina treinados em milhões de gráficos vetoriais para rastrear formas de forma inteligente, suavizar curvas e agrupar cores, produzindo resultados muito superiores aos algoritmos tradicionais de auto-rastreamento." }
              ].map((faq, i) => (
                <div key={i} className="border-b border-zinc-200 pb-8">
                  <h3 className="text-xl font-semibold mb-3 text-zinc-900">{faq.q}</h3>
                  <p className="text-zinc-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA */}
        <section className="py-24 bg-zinc-50 border-t border-zinc-200">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Pronto para vetorizar?</h2>
            <p className="text-xl text-zinc-600 mb-10">Junte-se a milhares de designers economizando horas de rastreamento manual.</p>
            <Link href="/tool">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                Experimente o Vectorify Agora
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
