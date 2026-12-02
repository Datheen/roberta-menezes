'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SiFacebook, SiInstagram, SiWhatsapp } from 'react-icons/si';
import {
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  GraduationCap,
  Heart,
  Mail,
  Menu,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';

const whatsappUrl = 'https://wa.me/5592988435324';
const siteUrl = 'https://psirobertamenezes.com.br';

const professionalSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#profissional`,
      name: 'Roberta Keite Bento de Menezes',
      url: siteUrl,
      image: `${siteUrl}/images/sobre-image-1.webp`,
      email: 'roberta.keite@gmail.com',
      telephone: '+5592988435324',
      jobTitle: 'Psicóloga, Neuropsicóloga, Psicopedagoga e Psicóloga Jurídica e Forense',
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'CRP',
        value: '20/13108',
      },
      sameAs: [
        'https://www.instagram.com/psirobertamenezes/',
        'https://www.facebook.com/roberta.menezes.79',
      ],
      knowsAbout: [
        'Psicologia Clínica',
        'Neuropsicologia',
        'Psicopedagogia',
        'Psicologia Jurídica e Forense',
        'Terapia Cognitivo-Comportamental',
        'Análise do Comportamento Aplicada',
        'Avaliação psicológica e neuropsicológica',
      ],
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#atendimento-psicologico`,
      name: 'Atendimento psicológico presencial em Manaus e online no Brasil',
      serviceType: ['Psicoterapia', 'Avaliação psicológica', 'Avaliação neuropsicológica'],
      provider: { '@id': `${siteUrl}/#profissional` },
      areaServed: [
        { '@type': 'City', name: 'Manaus' },
        { '@type': 'AdministrativeArea', name: 'Amazonas' },
        { '@type': 'Country', name: 'Brasil' },
      ],
    },
  ],
};

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Atendimentos', href: '#atendimentos' },
  { label: 'Contato', href: '#contato' },
];

const aboutImages = [
  {
    src: '/images/sobre-image-1.webp',
    alt: 'Roberta Menezes em seu consultório',
    caption: 'Roberta Menezes',
  },
  {
    src: '/images/sobre-image-2.webp',
    alt: 'Criança realizando uma atividade com blocos coloridos durante o acompanhamento',
    caption: 'Atividade durante o acompanhamento',
  },
  {
    src: '/images/sobre-image-3.webp',
    alt: 'Material informativo sobre acolhimento no luto materno',
    caption: 'Acolhimento e informação sobre o luto materno',
  },
  {
    src: '/images/sobre-image-4.webp',
    alt: 'Roberta Menezes em uma ação de conscientização sobre saúde',
    caption: 'Ação de conscientização em saúde',
  },
];

const services = [
  {
    title: 'Psicoterapia',
    description: 'Atendimento para crianças, adolescentes e adultos.',
    icon: Brain,
  },
  {
    title: 'Avaliação psicológica e neuropsicológica',
    description: 'Avaliação dos aspectos cognitivos, emocionais e comportamentais.',
    icon: Sparkles,
  },
  {
    title: 'Acompanhamento de TEA',
    description: 'Apoio ao desenvolvimento de crianças com Transtorno do Espectro Autista.',
    icon: Heart,
  },
  {
    title: 'Intervenções ABA',
    description: 'Intervenções baseadas nos princípios da Análise do Comportamento Aplicada.',
    icon: UsersRound,
  },
  {
    title: 'TDAH e aprendizagem',
    description: 'Acompanhamento de crianças com TDAH e dificuldades de aprendizagem.',
    icon: Brain,
  },
  {
    title: 'Desenvolvimento de habilidades',
    description: 'Desenvolvimento de habilidades cognitivas, emocionais, sociais e comportamentais.',
    icon: Sparkles,
  },
  {
    title: 'Orientação familiar',
    description: 'Acolhimento e orientação para famílias ao longo do processo terapêutico.',
    icon: Heart,
  },
  {
    title: 'Orientação a pais e responsáveis',
    description: 'Estratégias e apoio para quem acompanha o desenvolvimento da criança.',
    icon: UsersRound,
  },
];

function AnimatedTitleText({
  text,
  startIndex,
  className = '',
}: {
  text: string;
  startIndex: number;
  className?: string;
}) {
  let characterIndex = startIndex;

  return text.split(/(\s+)/).filter(Boolean).map((token) => {
    const tokenStartIndex = characterIndex;
    const characters = Array.from(token);
    characterIndex += characters.length;

    return (
      <span
        aria-hidden="true"
        className={`inline-block ${/^\s+$/.test(token) ? 'whitespace-pre' : 'whitespace-nowrap'} ${className}`}
        key={tokenStartIndex}
      >
        {characters.map((character, index) => (
          <span
            aria-hidden="true"
            className="hero-title-char inline-block"
            key={tokenStartIndex + index}
            style={{ animationDelay: `${(tokenStartIndex + index) * 28}ms` }}
          >
            {character}
          </span>
        ))}
      </span>
    );
  });
}

function AppointmentForm() {
  const [submissionState, setSubmissionState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmissionState('sending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('O envio não foi concluído.');

      form.reset();
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    }
  }

  return (
    <form action="https://formspree.io/f/mkjrlgnp" method="POST" onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <input name="_subject" type="hidden" value="Novo contato pelo site" />
      <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        Não preencha este campo
        <input autoComplete="off" name="_gotcha" tabIndex={-1} type="text" />
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#424b45]">
        Como posso te chamar?
        <input
          autoComplete="name"
          className="min-h-12 rounded-lg border border-[#dce0d9] bg-[#fffefa] px-4 font-normal outline-none transition focus:border-[#56725d] focus:ring-2 focus:ring-[#56725d]/15"
          name="name"
          placeholder="Seu nome"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#424b45]">
        Seu e-mail
        <input
          autoComplete="email"
          className="min-h-12 rounded-lg border border-[#dce0d9] bg-[#fffefa] px-4 font-normal outline-none transition focus:border-[#56725d] focus:ring-2 focus:ring-[#56725d]/15"
          id="form-email"
          name="email"
          placeholder="voce@exemplo.com"
          pattern="[A-Za-z0-9._%+\x2d]+@[A-Za-z0-9.\x2d]+\.[A-Za-z]{2,}"
          type="email"
          title="Digite um e-mail válido, como voce@exemplo.com."
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#424b45] sm:col-span-2">
        Breve descrição do assunto
        <textarea
          className="min-h-28 resize-y rounded-lg border border-[#dce0d9] bg-[#fffefa] px-4 py-3 font-normal outline-none transition focus:border-[#56725d] focus:ring-2 focus:ring-[#56725d]/15"
          name="assunto"
          placeholder="Conte brevemente como posso ajudar."
          required
          rows={4}
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-[#424b45] sm:col-span-2">
        Preferência de atendimento
        <span className="relative block">
          <select
            className="min-h-12 w-full appearance-none rounded-lg border border-[#dce0d9] bg-[#fffefa] py-3 pl-4 pr-12 font-normal outline-none transition focus:border-[#56725d] focus:ring-2 focus:ring-[#56725d]/15"
            defaultValue=""
            name="preferencia_atendimento"
            required
          >
            <option disabled value="">Selecione uma opção</option>
            <option value="Online">Online</option>
            <option>Presencial</option>
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#69716b]" size={17} />
        </span>
      </label>
      <div className="sm:col-span-2">
        <button
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#56725d] px-7 text-sm font-semibold text-white transition hover:bg-[#465e4c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465e4c] disabled:cursor-wait disabled:opacity-75 sm:w-auto"
          disabled={submissionState === 'sending'}
          type="submit"
        >
          {submissionState === 'sending' ? (
            <><LoaderCircle aria-hidden="true" className="animate-spin" size={17} /> Enviando...</>
          ) : submissionState === 'success' ? (
            <><Check aria-hidden="true" size={17} /> Concluído!</>
          ) : (
            <><Mail aria-hidden="true" size={17} /> Enviar e-mail</>
          )}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-[#69716b]">
          Seus dados serão enviados com segurança para que a Roberta possa responder ao seu contato.
        </p>
        <p aria-live="polite" className="mt-2 text-xs leading-relaxed text-[#465e4c]" role={submissionState === 'error' ? 'alert' : 'status'}>
          {submissionState === 'success' && 'Mensagem enviada. Os campos foram limpos.'}
          {submissionState === 'error' && 'Não foi possível enviar sua mensagem. Tente novamente; seus dados continuam preenchidos.'}
        </p>
      </div>
    </form>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedAboutImage, setSelectedAboutImage] = useState<(typeof aboutImages)[number] | null>(null);
  const closeImageButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedAboutImage) return;

    const previousFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeImageButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedAboutImage(null);
      if (event.key === 'Tab') {
        event.preventDefault();
        closeImageButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusedElement?.focus();
    };
  }, [selectedAboutImage]);

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#2c302e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalSchema).replace(/</g, '\\u003c') }}
      />
      <header className="relative z-20 mx-auto flex min-h-19.5 max-w-7xl items-center justify-between px-5 sm:px-8 lg:min-h-23 lg:px-12">
        <a aria-label="Roberta Menezes, início" className="flex items-center gap-3" href="#inicio">
          <Image
            alt=""
            className="size-12 object-contain mix-blend-multiply"
            height={48}
            src="/images/white-logo.webp"
            width={48}
          />
          <span className="grid gap-0.5">
            <span className="font-serif text-[17px] leading-tight sm:text-lg">Roberta Menezes</span>
            <span className="text-[9px] tracking-[0.28em] text-[#626c65]">PSICOLOGIA</span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {navigation.map((item, index) => (
            <a
              className={`border-b pb-2 text-[13px] transition hover:text-[#56725d] ${index === 0 ? 'border-[#56725d] text-[#465e4c]' : 'border-transparent text-[#505852]'}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="hidden min-h-11 items-center gap-2 rounded-full bg-[#56725d] px-5 text-xs font-medium text-white transition hover:bg-[#465e4c] md:inline-flex"
          href="#form-email"
        >
          <Mail aria-hidden="true" size={16} /> Enviar e-mail
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="grid size-10 place-items-center rounded-full border border-[#dce0d9] text-[#465e4c] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {menuOpen && (
          <nav aria-label="Menu mobile" className="absolute inset-x-4 top-[calc(100%-4px)] grid gap-1 rounded-xl border border-[#e2e4df] bg-[#fffefa] p-3 shadow-lg md:hidden">
            {navigation.map((item) => (
              <a
                className="rounded-lg px-4 py-3 text-sm text-[#424b45] hover:bg-[#f1f3ee]"
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#56725d] px-4 text-sm text-white"
              href="#form-email"
              onClick={() => setMenuOpen(false)}
            >
              <Mail aria-hidden="true" size={16} /> Enviar e-mail
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-8 bg-white px-5 pb-14 pt-8 sm:px-8 sm:pb-20 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-8" id="inicio">
          <div className="relative z-10 max-w-xl text-center lg:py-12 lg:text-left">
            <p className="mb-5 text-[8px] font-medium tracking-[0.18em] text-[#737e75] sm:text-[11px] sm:tracking-[0.22em]">
              SAÚDE MENTAL <span className="px-1">•</span> AUTOCONHECIMENTO <span className="px-1">•</span> EQUILÍBRIO
            </p>
            <h1
              className="font-serif text-[clamp(2.8rem,8vw,4.5rem)] leading-[1.08] text-[#2c302e]"
            >
              <span className="sr-only">Cuidar da sua mente também é prioridade</span>
              <span aria-hidden="true" className="block">
                <AnimatedTitleText startIndex={0} text="Cuidar da sua " />
              </span>
              <span aria-hidden="true" className="block">
                <AnimatedTitleText className="text-[#56725d]" startIndex={14} text="mente" />
                <AnimatedTitleText startIndex={19} text=" também" />
              </span>
              <span aria-hidden="true" className="block">
                <AnimatedTitleText startIndex={26} text="é prioridade" />
              </span>
            </h1>
            <p className="hidden md:block mx-auto mt-5 max-w-md text-[15px] leading-7 text-[#5f6662] sm:text-base lg:mx-0 lg:mt-10">
              Atendimento psicológico online ou presencial para te ajudar a viver com mais leveza, equilíbrio e bem-estar.
            </p>
            <a
              className="lg:mt-20 mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#56725d] px-6 text-sm font-medium text-white transition hover:bg-[#465e4c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#465e4c]"
              href={`${whatsappUrl}?text=${encodeURIComponent('Olá, Roberta! Gostaria de agendar uma consulta.')}`}
              rel="noreferrer"
              target="_blank"
            >
              <SiWhatsapp aria-hidden="true" size={17} /> Agendar minha consulta
            </a>
            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-[#5f6662] sm:text-[13px] lg:justify-start">
              <ShieldCheck aria-hidden="true" className="text-[#718879]" size={18} /> Atendimento sigiloso e acolhedor
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-135 lg:max-w-none">
            <div className="relative aspect-4/4 scale-120 mt-0 lg:scale-150 lg:mt-16 lg:right-11.5 overflow-hidden sm:aspect-5/4">
              <Image
                alt="Psicóloga em seu consultório acolhedor, com uma ilustração botânica ao fundo"
                className="object-cover object-center"
                fill
                preload
                quality={90}
                sizes="(max-width: 1024px): 100vw, 50vw"
                src="/images/hero-roberta.webp"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/5 bg-gradient-to-r from-transparent via-white/70 to-white lg:block"
              />
            </div>
          </div>
        </section>

        <section className="relative z-10 -mt-8 rounded-none border-t-8 border-[#9ca08c] bg-[#fbfaf7] lg:-mt-12 lg:rounded-t-[3rem] lg:border-t lg:border-[#e5e6e1]" id="sobre">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-0 lg:px-12 lg:py-20">
            <div className="flex flex-col gap-7 lg:border-r lg:border-[#e2e4df] lg:pr-10">
              <div>
                <p className="text-[10px] -mt-5 font-semibold tracking-[0.2em] text-[#829084]">SOBRE A PROFISSIONAL</p>
                <Image
                  alt="Roberta Menezes"
                  className="my-8 h-auto w-64 object-contain object-left sm:w-80"
                  height={160}
                  id="logo-text"
                  src="/images/roberta-sign.webp"
                  width={320}
                />
                <p className="mt-3 text-sm font-medium leading-6 text-[#46574b]">
                  Psicóloga · Neuropsicóloga · Psicopedagoga · Psicóloga Jurídica e Forense
                </p>
                <p className="mt-1 text-xs text-[#68716b]">CRP 20/13108</p>
                <p className="mt-4 text-sm leading-6 text-[#5f6662]">
                  Atua na promoção da saúde mental e do desenvolvimento humano, com atenção aos processos cognitivos, emocionais e comportamentais.
                </p>
                <div className="mt-3 border-l-2 border-[#aab8aa] pl-4">
                  <h3 className="font-serif text-xl text-[#526e5a]">Um cuidado ético e singular</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f6662]">
                    O trabalho é humanizado, ético e fundamentado cientificamente. Cada acompanhamento considera a história, as potencialidades e o contexto familiar e social da pessoa, buscando promover autonomia, qualidade de vida e desenvolvimento.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#5f6662]">
                    A orientação à família também faz parte do cuidado: apoiar quem acompanha o paciente fortalece o processo terapêutico.
                  </p>
                </div>
              </div>
              <div aria-label="Galeria de fotos" className="grid grid-cols-2 gap-3 sm:gap-4">
                {aboutImages.map((image) => (
                  <button
                    aria-label={`Ampliar foto: ${image.alt}`}
                    className="group relative aspect-[3/4] cursor-zoom-in overflow-hidden rounded-[1.25rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#56725d]"
                    key={image.src}
                    onClick={() => setSelectedAboutImage(image)}
                    type="button"
                  >
                    <Image
                      alt={image.alt}
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      src={image.src}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-9 lg:pl-10" id="atendimentos">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#829084]">CUIDADO COM PRESENÇA</p>
                <h2 className="mt-2 font-serif text-3xl text-[#526e5a]">Como posso te ajudar</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-[#68716b]">
                  Acompanhamento psicológico e desenvolvimento para diferentes fases da vida e necessidades.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {services.map(({ title, description, icon: Icon }) => (
                  <article className="flex items-start gap-3 border-b border-[#e4e7e1] py-4 first:pt-0" key={title}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e8ece8] text-[#65786a]">
                      <Icon aria-hidden="true" size={20} strokeWidth={1.4} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base text-[#536d59]">{title}</h3>
                      <p className="mt-1 text-[13px] leading-5 text-[#5f6662]">{description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="rounded-2xl border border-[#dfe5dd] bg-[#eef1eb] p-5 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#778579]">FORMAÇÃO E QUALIFICAÇÃO</p>
                    <h3 className="mt-1 font-serif text-2xl text-[#526e5a]">Abordagens de trabalho</h3>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <GraduationCap aria-hidden="true" className="mt-0.5 shrink-0 text-[#738675]" size={19} strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-semibold text-[#46574b]">Terapia Cognitivo-Comportamental</p>
                      <p className="mt-1 text-xs leading-5 text-[#69736b]">Especialização em TCC</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen aria-hidden="true" className="mt-0.5 shrink-0 text-[#738675]" size={18} strokeWidth={1.5} />
                    <div>
                      <p className="text-xs font-semibold text-[#46574b]">Análise do Comportamento Aplicada</p>
                      <p className="mt-1 text-xs leading-5 text-[#69736b]">Especialização em ABA</p>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-[#69736b] sm:col-span-2">
                    Áreas de atuação: Psicologia Clínica, Neuropsicologia, Psicopedagogia e Psicologia Jurídica e Forense.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#dce3dc]" id="contato">
          <svg aria-hidden="true" className="absolute inset-x-0 top-0 h-12 w-full -translate-y-px" preserveAspectRatio="none" viewBox="0 0 1440 80">
            <path d="M0 0h1440v25c-220 48-375-34-600 6S385 76 0 24V0Z" fill="#fbfaf7" />
          </svg>
          <span aria-hidden="true" className="pointer-events-none absolute -right-4 top-16 hidden font-serif text-[18rem] leading-none text-[#56725d]/10 lg:block">Ψ</span>
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-28">
            <div className="mx-auto max-w-xl self-center text-center lg:mx-0">
              <Heart aria-hidden="true" className="heart-beat mx-auto fill-current text-[#667c6b]" size={21} strokeWidth={1.4} />
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#526e5a] sm:text-4xl">
                Você não precisa enfrentar isso sozinho(a).
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#58645c]">
                Vamos juntos transformar seus desafios em crescimento e mais bem-estar para sua vida.
              </p>
              <a
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#56725d] px-6 text-sm font-medium text-white transition hover:bg-[#465e4c]"
                href={`${whatsappUrl}?text=${encodeURIComponent('Olá, Roberta! Gostaria de agendar uma consulta.')}`}
                rel="noreferrer"
                target="_blank"
              >
                <SiWhatsapp aria-hidden="true" size={17} /> Agendar minha consulta
              </a>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 text-xs text-[#4f5c53] sm:flex-row sm:gap-5">
                <a className="inline-flex items-center gap-2 hover:text-[#304737]" href={whatsappUrl} rel="noreferrer" target="_blank">
                  <SiWhatsapp aria-hidden="true" size={16} /> (92) 98843-5324
                </a>
                <span aria-hidden="true" className="hidden h-4 border-l border-[#aebbb0] sm:block" />
                <a className="inline-flex items-center gap-2 hover:text-[#304737]" href="https://instagram.com/psicologarobertameneses" rel="noreferrer" target="_blank">
                  <SiInstagram aria-hidden="true" size={16} /> @psirobertamenezes
                </a>
              </div>
              <div className="mx-auto mt-8 w-full max-w-lg border-t border-[#b9c5ba]/70 pt-6">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#718078]">SIGA MINHAS REDES SOCIAIS</p>
                <div className="mt-4 grid gap-2 text-left sm:grid-cols-3">
                  <a className="social-link flex min-w-0 items-center gap-3 rounded-xl border border-white/60 bg-white/35 p-3 transition hover:bg-white/70" href="https://www.instagram.com/psirobertamenezes/" rel="noreferrer" target="_blank">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8ece8] text-[#617767]"><SiInstagram aria-hidden="true" size={17} /></span>
                    <span className="min-w-0"><span className="block text-xs font-semibold text-[#46574b]">Instagram</span><span className="mt-0.5 block truncate text-[10px] text-[#69736b]">@psirobertamenezes</span></span>
                  </a>
                  <a className="social-link flex min-w-0 items-center gap-3 rounded-xl border border-white/60 bg-white/35 p-3 transition hover:bg-white/70" href="https://www.facebook.com/roberta.menezes.79" rel="noreferrer" target="_blank">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8ece8] text-[#617767]"><SiFacebook aria-hidden="true" size={17} /></span>
                    <span className="min-w-0"><span className="block text-xs font-semibold text-[#46574b]">Facebook</span><span className="mt-0.5 block truncate text-[10px] text-[#69736b]">Perfil profissional</span></span>
                  </a>
                  <a className="social-link flex min-w-0 items-center gap-3 rounded-xl border border-white/60 bg-white/35 p-3 transition hover:bg-white/70" href="mailto:roberta.keite@gmail.com">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8ece8] text-[#617767]"><Mail aria-hidden="true" size={17} /></span>
                    <span className="min-w-0"><span className="block text-xs font-semibold text-[#46574b]">E-mail</span><span className="mt-0.5 block truncate text-[10px] text-[#69736b]">roberta.keite@gmail.com</span></span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/60 bg-[#f6f5f0]/75 p-5 sm:p-8">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#738078]">PRIMEIRO PASSO</p>
              <h3 className="mt-2 font-serif text-2xl text-[#405849]">Vamos conversar?</h3>
              <p className="mb-6 mt-2 text-sm leading-6 text-[#626b65]">Deixe seus dados e a Roberta entrará em contato por e-mail.</p>
              <AppointmentForm />
            </div>
          </div>
          <footer className="border-t border-[#bfc9bf]/70 px-5 py-5 text-center text-[11px] text-[#68736b]">
            © 2026 Roberta Menezes - Psicologia | Todos os direitos reservados
          </footer>
        </section>
      </main>
      {selectedAboutImage && (
        <div
          aria-label={`${selectedAboutImage.caption}, imagem ampliada`}
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171c19]/90 p-4 backdrop-blur-sm motion-safe:animate-[lightbox-enter_180ms_ease-out_both] sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedAboutImage(null);
          }}
          role="dialog"
        >
          <div className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col items-center">
            <button
              aria-label="Fechar imagem ampliada"
              className="absolute -top-3 right-0 z-10 grid size-11 translate-y-[-100%] place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur transition hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-1 sm:top-1 sm:translate-y-0"
              onClick={() => setSelectedAboutImage(null)}
              ref={closeImageButtonRef}
              type="button"
            >
              <X aria-hidden="true" size={21} />
            </button>
            <div className="relative h-[min(78dvh,52rem)] w-full overflow-hidden rounded-xl sm:rounded-2xl">
              <Image
                alt={selectedAboutImage.alt}
                className="object-contain"
                fill
                sizes="(max-width: 640px) 100vw, 90vw"
                src={selectedAboutImage.src}
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/85">{selectedAboutImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
