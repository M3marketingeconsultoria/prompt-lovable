import { Sparkles, Heart, Award, MapPin, MessageCircle, Instagram, Flower2, Waves, Hand, Sun, Droplets, Feather } from "lucide-react";
import { whatsLink, INSTAGRAM, ENDERECO, MAPS } from "./config";

// Serviços PROVISÓRIOS — substituir pela lista real da clínica
const servicosFacial = [
  { icon: Sparkles, nome: "Limpeza de pele", desc: "Pele renovada, livre de impurezas e com viço natural." },
  { icon: Droplets, nome: "Hidratação facial", desc: "Nutrição profunda para uma pele macia e luminosa." },
  { icon: Sun, nome: "Tratamento de manchas", desc: "Uniformização do tom com protocolos personalizados." },
];
const servicosCorporal = [
  { icon: Waves, nome: "Drenagem linfática", desc: "Reduz o inchaço e traz leveza ao corpo." },
  { icon: Hand, nome: "Massagem modeladora", desc: "Contorno definido e redução de medidas." },
  { icon: Feather, nome: "Massagem relaxante", desc: "Um momento só seu para aliviar as tensões." },
];

const Wpp = ({ children = "Agende sua avaliação", className = "btn-primary" }: { children?: React.ReactNode; className?: string }) => (
  <a href={whatsLink()} target="_blank" rel="noreferrer" className={className}>
    <MessageCircle size={18} /> {children}
  </a>
);

export default function App() {
  return (
    <>
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 bg-rose-claro/90 backdrop-blur border-b border-vinho/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#inicio" className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo Estética Susete Alves" className="h-11 w-11" />
            <span className="font-serif text-xl text-vinho leading-none">Susete Alves<span className="block text-[10px] font-sans uppercase tracking-[0.25em] text-dourado mt-1">Estética</span></span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#sobre" className="hover:text-vinho">Sobre</a>
            <a href="#servicos" className="hover:text-vinho">Tratamentos</a>
            <a href="#contato" className="hover:text-vinho">Contato</a>
          </nav>
          <Wpp className="btn-primary !px-5 !py-2.5 hidden sm:inline-flex">Agendar</Wpp>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-rose blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <div>
            <p className="eyebrow">Facial & Corporal · Viamão</p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-vinho md:text-7xl">
              Apaixone-se pelo <em className="text-dourado">ato de se cuidar</em>
            </h1>
            <p className="mt-6 max-w-md text-lg text-tinta/75 font-light">
              Há mais de 25 anos proporcionando bem-estar e autoestima em Viamão, com atendimento acolhedor e tratamentos pensados para você.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Wpp />
              <a href="#servicos" className="btn-outline">Ver tratamentos</a>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="absolute inset-0 -m-6 rounded-full border border-dourado/40" />
            <div className="absolute inset-0 -m-12 rounded-full border border-vinho/10" />
            <img src="/logo.png" alt="" className="relative h-72 w-72 md:h-96 md:w-96 drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="bg-vinho text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-center sm:grid-cols-3">
          {[
            { n: "+25", t: "anos de experiência" },
            { n: "+3 mil", t: "seguidoras que confiam" },
            { n: "100%", t: "atendimento personalizado" },
          ].map((i) => (
            <div key={i.t}>
              <p className="font-serif text-5xl text-dourado">{i.n}</p>
              <p className="mt-1 text-sm uppercase tracking-widest text-white/80">{i.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center">
          <div className="aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-vinho to-vinho-claro p-1">
            <div className="flex h-full items-center justify-center rounded-[1.8rem] bg-nude text-center text-vinho/50 text-sm px-8">
              {/* Substituir por foto da Susete / do espaço */}
              Foto da Susete ou do espaço
            </div>
          </div>
          <div>
            <p className="eyebrow">Sobre nós</p>
            <h2 className="titulo mt-4">Cuidado que transforma, de dentro para fora</h2>
            <p className="mt-6 text-tinta/75 font-light leading-relaxed">
              A Estética Susete Alves nasceu do desejo de oferecer às mulheres de Viamão um espaço de acolhimento, cuidado e
              autoestima. Ao longo de mais de 25 anos, unimos técnica, carinho e atenção a cada detalhe para que você saia
              daqui se sentindo ainda mais bonita e confiante.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Award, t: "Experiência de mais de duas décadas" },
                { icon: Heart, t: "Atendimento humanizado e exclusivo" },
                { icon: Flower2, t: "Ambiente aconchegante e reservado" },
              ].map(({ icon: I, t }) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-rose text-vinho"><I size={18} /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="bg-nude py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <p className="eyebrow">Tratamentos</p>
            <h2 className="titulo mt-4">Facial e Corporal</h2>
          </div>
          {[
            { titulo: "Estética Facial", itens: servicosFacial },
            { titulo: "Estética Corporal", itens: servicosCorporal },
          ].map((g) => (
            <div key={g.titulo} className="mt-14">
              <h3 className="font-serif text-2xl text-vinho mb-6 flex items-center gap-4">
                {g.titulo} <span className="h-px flex-1 bg-dourado/40" />
              </h3>
              <div className="grid gap-6 md:grid-cols-3">
                {g.itens.map(({ icon: I, nome, desc }) => (
                  <div key={nome} className="group rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-vinho/10">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-rose text-vinho transition group-hover:bg-vinho group-hover:text-white"><I /></span>
                    <h4 className="mt-6 font-serif text-2xl text-tinta">{nome}</h4>
                    <p className="mt-2 text-sm text-tinta/70 font-light">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-vinho px-8 py-16 text-center text-white">
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-vinho-claro/50 blur-2xl" />
            <p className="eyebrow relative">Primeiro passo</p>
            <h2 className="relative mt-4 font-serif text-4xl md:text-5xl">Agende sua avaliação</h2>
            <p className="relative mx-auto mt-4 max-w-md text-white/80 font-light">
              Vamos entender suas necessidades e montar o tratamento ideal para você.
            </p>
            <Wpp className="btn relative mt-8 bg-white text-vinho hover:bg-rose">Falar no WhatsApp</Wpp>
          </div>
        </div>
      </section>

      {/* Contato / Footer */}
      <footer id="contato" className="border-t border-vinho/10 bg-rose-claro">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-14 w-14" />
            <p className="font-serif text-2xl text-vinho">Estética Susete Alves</p>
          </div>
          <a href={MAPS} target="_blank" rel="noreferrer" className="flex gap-3 text-sm hover:text-vinho">
            <MapPin className="text-vinho shrink-0" size={20} /> {ENDERECO}
          </a>
          <div className="flex flex-col gap-3 text-sm">
            <a href={whatsLink()} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-vinho"><MessageCircle className="text-vinho" size={20} /> (51) 99378-3949</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-vinho"><Instagram className="text-vinho" size={20} /> @esteticasusetealves</a>
          </div>
        </div>
        <p className="pb-8 text-center text-xs text-tinta/50">© {new Date().getFullYear()} Estética Susete Alves · Viamão/RS</p>
      </footer>

      {/* WhatsApp flutuante */}
      <a href={whatsLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-105 transition">
        <MessageCircle />
      </a>
    </>
  );
}
