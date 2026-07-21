import { useState } from 'react'
import logo from './imports/image.png'

const NAV_LINKS = ['Serviços', 'Sobre', 'Diferenciais', 'Contato']

const SERVICES = [
  {
    id: '01',
    title: 'Recebimento',
    desc: 'Conferência rigorosa de notas fiscais, inspeção de qualidade e registro de entrada com rastreabilidade total desde o primeiro toque.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="6" y="14" width="36" height="26" rx="1" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M6 22h36" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M16 8v6M32 8v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/>
        <path d="M24 30l-4-4m4 4l4-4m-4 4v-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/>
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Armazenagem',
    desc: 'Gestão inteligente de espaço, endereçamento de posições e controle de estoque com FIFO/LIFO. Máxima ocupação, zero desperdício.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <rect x="4" y="8" width="40" height="32" rx="1" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M4 20h40M4 32h40" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M16 8v32M32 8v32" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Separação',
    desc: 'Picking e packing ágeis com conferência eletrônica, reduzindo erros de separação a zero. Velocidade e precisão em cada pedido.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M24 16v8l5 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/>
        <path d="M8 8l6 6M40 8l-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/>
      </svg>
    ),
  },
  {
    id: '04',
    title: 'Expedição',
    desc: 'Preparação, conferência e despacho de pedidos com documentação completa. Pontualidade e integridade das cargas do início ao fim.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9">
        <path d="M4 32h28V12H4v20z" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M32 18h6l6 8v6h-12V18z" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="12" cy="36" r="4" stroke="currentColor" strokeWidth="2.5"/>
        <circle cx="36" cy="36" r="4" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
    ),
  },
]

const STATS = [
  { value: '99,8%', label: 'Acuracidade de estoque' },
  { value: '< 24h', label: 'Tempo médio de separação' },
  { value: '0', label: 'Tolerância a desvios' },
  { value: '100%', label: 'Rastreabilidade de carga' },
]

const DIFFERENTIALS = [
  { title: 'Tecnologia WMS', desc: 'Sistema de gerenciamento de armazém integrado com ERP do cliente para visibilidade em tempo real.' },
  { title: 'Equipe Especializada', desc: 'Profissionais treinados em boas práticas de armazenagem, NR-11 e segurança operacional.' },
  { title: 'Processos Auditáveis', desc: 'Fluxos documentados e auditáveis em cada etapa, do recebimento à expedição.' },
  { title: 'Flexibilidade Operacional', desc: 'Adaptamos a operação ao seu volume, sazonalidade e tipo de produto sem custo adicional.' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ nome: '', empresa: '', email: '', mensagem: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>

      {/* ── NAV ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
        style={{ height: 60, backgroundColor: '#1c1c1b', borderBottom: '1px solid #2e2e2c', padding: '0 1.25rem' }}
      >
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="G2E Logística" className="w-9 h-9 rounded-full object-cover" style={{ backgroundColor: '#d9d9d9' }} />
          <span className="text-white font-bold tracking-widest text-sm uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: '0.12em' }}>
            G2E Logística
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => scrollTo(link.toLowerCase())}
              className="text-xs uppercase tracking-widest bg-transparent border-0 cursor-pointer transition-colors duration-150"
              style={{ color: '#9b9b97', fontFamily: "'JetBrains Mono', monospace" }}
              onMouseEnter={e => (e.currentTarget.style.color = '#cc1e1e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#9b9b97')}
            >
              {link}
            </button>
          ))}
          <button onClick={() => scrollTo('contato')}
            className="text-xs uppercase tracking-widest px-4 py-2 font-bold transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--primary)', color: '#fff', fontFamily: "'JetBrains Mono', monospace", border: 'none', cursor: 'pointer' }}
          >
            Falar conosco
          </button>
        </nav>

        {/* Hamburger */}
        <button className="md:hidden text-white p-1 bg-transparent border-0 cursor-pointer" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
            {menuOpen
              ? <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
              : <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
            }
          </svg>
        </button>

        {/* Mobile menu drawer */}
        {menuOpen && (
          <div className="absolute top-full left-0 right-0 flex flex-col md:hidden" style={{ backgroundColor: '#111110', borderBottom: '1px solid #2e2e2c' }}>
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => scrollTo(link.toLowerCase())}
                className="text-left px-5 py-4 text-xs uppercase tracking-widest bg-transparent border-0 cursor-pointer"
                style={{ color: '#9b9b97', borderBottom: '1px solid #1e1e1c', fontFamily: "'JetBrains Mono', monospace" }}
              >
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo('contato')}
              className="text-left px-5 py-4 text-xs uppercase tracking-widest font-bold bg-transparent border-0 cursor-pointer"
              style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}
            >
              → Falar conosco
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative flex flex-col justify-center overflow-hidden"
        style={{ minHeight: '100svh', backgroundColor: '#1c1c1b', paddingTop: 60 }}
      >
        {/* bg image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1600&h=900&fit=crop&auto=format"
            alt="Armazém logístico"
            className="w-full h-full object-cover"
            style={{ opacity: 0.15 }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1c1c1b 45%, #0e1533 100%)' }} />
        </div>

        {/* left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: 'var(--primary)' }} />

        {/* content */}
        <div className="relative z-10 px-6 md:px-14 lg:px-20 xl:px-28 pt-10 pb-36 md:pb-28 max-w-5xl">
          <div className="inline-flex items-center gap-2.5 mb-6 px-3 py-1.5" style={{ border: '1px solid #3a3a38' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--primary)' }} />
            <span className="text-xs uppercase tracking-widest" style={{ color: '#9b9b97', fontFamily: "'JetBrains Mono', monospace" }}>
              Especialistas em logística interna
            </span>
          </div>

          <h1
            className="font-black uppercase text-white leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2.8rem, 9vw, 7.5rem)', letterSpacing: '-0.01em' }}
          >
            A OPERAÇÃO<br />
            <span style={{ color: 'var(--primary)' }}>CERTA,</span><br />
            NO TEMPO<br />CERTO.
          </h1>

          <p className="mt-6 mb-8 max-w-lg leading-relaxed text-sm md:text-base" style={{ color: '#9b9b97' }}>
            Do recebimento à expedição, gerenciamos cada etapa da sua cadeia interna com precisão, tecnologia e mão de obra especializada.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => scrollTo('serviços')}
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 font-bold text-xs uppercase tracking-widest transition-opacity hover:opacity-85"
              style={{ backgroundColor: 'var(--primary)', color: '#fff', fontFamily: "'JetBrains Mono', monospace", border: 'none', cursor: 'pointer' }}
            >
              Ver serviços
              <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/></svg>
            </button>
            <button onClick={() => scrollTo('contato')}
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 font-bold text-xs uppercase tracking-widest transition-colors"
              style={{ border: '1px solid #3a3a38', color: '#9b9b97', backgroundColor: 'transparent', fontFamily: "'JetBrains Mono', monospace", cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#9b9b97')}
            >
              Solicitar proposta
            </button>
          </div>
        </div>

        {/* Stats bar — stacks to 2×2 on mobile */}
        <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 md:grid-cols-4" style={{ borderTop: '1px solid #2e2e2c' }}>
          {STATS.map((s, i) => (
            <div key={i} className="px-4 md:px-6 py-4 flex flex-col gap-1"
              style={{ borderRight: (i % 2 === 0 || i < 3) ? '1px solid #2e2e2c' : undefined, borderTop: i >= 2 ? '1px solid #2e2e2c' : undefined }}
            >
              <span className="font-black text-white" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.3rem, 3vw, 1.8rem)' }}>
                {s.value}
              </span>
              <span className="text-xs uppercase tracking-wider" style={{ color: '#6b6b68', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="serviços" className="py-16 md:py-24 px-5 md:px-14 lg:px-20" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs uppercase tracking-widest mb-3 block" style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>
            — Serviços
          </span>
          <h2
            className="font-black uppercase mb-10 md:mb-16"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1 }}
          >
            CADA ETAPA,<br />
            <span style={{ color: 'var(--muted-foreground)' }}>SOB CONTROLE.</span>
          </h2>

          {/* 1 col mobile → 2 col desktop, with gap-px grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ backgroundColor: 'var(--border)' }}>
            {SERVICES.map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="sobre" className="py-16 md:py-24 px-5 md:px-14 lg:px-20" style={{ backgroundColor: '#1c1c1b' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest mb-4 block" style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>
              — Sobre nós
            </span>
            <h2
              className="font-black uppercase text-white mb-5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1 }}
            >
              LOGÍSTICA INTERNA É NOSSA ÚNICA ESPECIALIDADE.
            </h2>
            <p className="mb-4 leading-relaxed text-sm md:text-base" style={{ color: '#9b9b97' }}>
              Somos uma empresa dedicada exclusivamente à gestão de operações logísticas internas. Nossa expertise é profunda e focada: o que acontece dentro do seu armazém.
            </p>
            <p className="mb-7 leading-relaxed text-sm md:text-base" style={{ color: '#9b9b97' }}>
              Atuamos com equipes próprias, treinadas e certificadas, utilizando processos auditáveis e tecnologia WMS integrada ao seu ERP.
            </p>
            <div className="flex flex-col gap-3">
              {['Operação própria, sem terceirização de equipes', 'Certificação NR-11 e LGPD para dados operacionais', 'SLA definido em contrato com penalidades claras'].map(item => (
                <div key={item} className="flex items-start gap-3">
                  <span className="w-4 h-4 mt-0.5 flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                    <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="square"/></svg>
                  </span>
                  <span className="text-sm" style={{ color: '#9b9b97' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-4 lg:mt-0">
            <div className="absolute -top-3 -left-3 w-full h-full hidden sm:block" style={{ border: '1px solid #2e2e2c' }} />
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop&auto=format"
              alt="Operação de armazenagem"
              className="relative w-full object-cover"
              style={{ height: 'clamp(220px, 35vw, 420px)', backgroundColor: '#2e2e2c' }}
            />
            <div className="absolute bottom-0 left-0 right-0 px-5 py-3 flex items-center justify-between" style={{ backgroundColor: 'var(--primary)' }}>
              <span className="text-white font-bold text-sm uppercase tracking-wider" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Operação ativa</span>
              <span className="text-white text-xs hidden sm:block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>24/7 monitoring</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIFFERENTIALS ── */}
      <section id="diferenciais" className="py-16 md:py-24 px-5 md:px-14 lg:px-20" style={{ backgroundColor: 'var(--background)' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs uppercase tracking-widest mb-3 block" style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>
            — Diferenciais
          </span>
          <h2
            className="font-black uppercase mb-10 md:mb-16"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(2rem, 6vw, 4rem)', lineHeight: 1 }}
          >
            POR QUE A<br /><span style={{ color: 'var(--muted-foreground)' }}>G2E?</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: 'var(--border)' }}>
            {DIFFERENTIALS.map((d, i) => <DifferentialCard key={i} index={i + 1} title={d.title} desc={d.desc} />)}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contato" className="py-16 md:py-24 px-5 md:px-14 lg:px-20" style={{ backgroundColor: '#1c1c1b' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <span className="text-xs uppercase tracking-widest mb-4 block" style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>
              — Contato
            </span>
            <h2
              className="font-black uppercase text-white mb-5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1 }}
            >
              VAMOS FALAR<br />SOBRE SUA<br />OPERAÇÃO.
            </h2>
            <p className="mb-8 leading-relaxed text-sm md:text-base" style={{ color: '#9b9b97' }}>
              Nos conte sobre os seus desafios. Nossa equipe realiza um diagnóstico sem compromisso e apresenta uma proposta customizada em até 48 horas.
            </p>
            <div className="flex flex-col gap-5">
              {[
                { label: 'E-mail', value: 'contato@g2elogistica.com.br' },
                { label: 'WhatsApp', value: '+55 (35) 0 0000-0000' },
                { label: 'Localização', value: 'Extrema, MG — Brasil' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-widest" style={{ color: '#6b6b68', fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
                  <span className="font-semibold text-sm md:text-base" style={{ color: '#f0ede8' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {sent ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16" style={{ border: '1px solid #2e2e2c', minHeight: 300 }}>
                <div className="w-12 h-12 flex items-center justify-center" style={{ backgroundColor: 'var(--primary)' }}>
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M5 12l4 4L19 8" stroke="white" strokeWidth="2.5" strokeLinecap="square"/></svg>
                </div>
                <p className="text-white font-bold uppercase text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Mensagem enviada!</p>
                <p className="text-sm text-center" style={{ color: '#9b9b97' }}>Retornaremos em até 24 horas úteis.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" style={{ border: '1px solid #2e2e2c', padding: 'clamp(1rem, 4vw, 2rem)' }}>
                {[
                  { name: 'nome', label: 'Nome completo', type: 'text' },
                  { name: 'empresa', label: 'Empresa', type: 'text' },
                  { name: 'email', label: 'E-mail corporativo', type: 'email' },
                ].map(field => (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <label className="text-xs uppercase tracking-widest" style={{ color: '#6b6b68', fontFamily: "'JetBrains Mono', monospace" }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      value={form[field.name as keyof typeof form]}
                      onChange={e => setForm(f => ({ ...f, [field.name]: e.target.value }))}
                      className="px-4 py-3 text-sm outline-none transition-colors w-full"
                      style={{ backgroundColor: '#111110', border: '1px solid #2e2e2c', color: '#f0ede8', fontFamily: "'Barlow', sans-serif" }}
                      onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                      onBlur={e => (e.currentTarget.style.borderColor = '#2e2e2c')}
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs uppercase tracking-widest" style={{ color: '#6b6b68', fontFamily: "'JetBrains Mono', monospace" }}>Mensagem</label>
                  <textarea
                    rows={4}
                    required
                    value={form.mensagem}
                    onChange={e => setForm(f => ({ ...f, mensagem: e.target.value }))}
                    className="px-4 py-3 text-sm outline-none resize-none transition-colors w-full"
                    style={{ backgroundColor: '#111110', border: '1px solid #2e2e2c', color: '#f0ede8', fontFamily: "'Barlow', sans-serif" }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'var(--primary)')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2e2e2c')}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-1 px-5 py-3.5 font-bold text-xs uppercase tracking-widest transition-opacity hover:opacity-85 flex items-center justify-between w-full"
                  style={{ backgroundColor: 'var(--primary)', color: '#fff', fontFamily: "'JetBrains Mono', monospace", border: 'none', cursor: 'pointer' }}
                >
                  Enviar mensagem
                  <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/></svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="px-5 md:px-14 lg:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ backgroundColor: '#111110', borderTop: '1px solid #1e1e1c' }}
      >
        <div className="flex items-center gap-2">
          <img src={logo} alt="G2E Logística" className="w-7 h-7 rounded-full object-cover" style={{ backgroundColor: '#d9d9d9' }} />
          <span className="text-xs font-bold uppercase tracking-widest text-white" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>G2E Logística</span>
        </div>

        <p className="text-xs text-center" style={{ color: '#4b4b48', fontFamily: "'JetBrains Mono', monospace" }}>
          © 2026 G2E Logística Interna. Todos os direitos reservados.
        </p>

        <div className="hidden md:flex gap-4 flex-wrap justify-center">
          {['Recebimento', 'Armazenagem', 'Separação', 'Expedição'].map(s => (
            <span key={s} className="text-xs uppercase tracking-widest" style={{ color: '#4b4b48', fontFamily: "'JetBrains Mono', monospace" }}>{s}</span>
          ))}
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({ service }: { service: typeof SERVICES[0] }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="p-6 md:p-8 flex flex-col gap-4 transition-colors duration-200 cursor-default"
      style={{ backgroundColor: hovered ? '#1c1c1b' : 'var(--card)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-start justify-between">
        <div
          className="p-2.5"
          style={{
            color: hovered ? 'var(--primary)' : 'var(--foreground)',
            border: `1px solid ${hovered ? 'var(--primary)' : 'var(--border)'}`,
            transition: 'color 0.2s, border-color 0.2s',
          }}
        >
          {service.icon}
        </div>
        <span className="text-xs font-bold" style={{ color: hovered ? 'var(--primary)' : 'var(--muted-foreground)', fontFamily: "'JetBrains Mono', monospace", transition: 'color 0.2s' }}>
          {service.id}
        </span>
      </div>
      <h3
        className="font-black uppercase"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.5rem, 3vw, 1.9rem)', color: hovered ? '#f0ede8' : 'var(--foreground)', transition: 'color 0.2s' }}
      >
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: hovered ? '#9b9b97' : 'var(--muted-foreground)', transition: 'color 0.2s' }}>
        {service.desc}
      </p>
      <div
        className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mt-auto pt-3"
        style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace", borderTop: `1px solid ${hovered ? '#2e2e2c' : 'var(--border)'}`, transition: 'border-color 0.2s' }}
      >
        Saiba mais
        <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/></svg>
      </div>
    </div>
  )
}

function DifferentialCard({ index, title, desc }: { index: number; title: string; desc: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="p-6 md:p-8 flex flex-col gap-3 transition-colors duration-200 cursor-default"
      style={{ backgroundColor: hovered ? '#f0ede8' : 'var(--card)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="text-xs font-bold" style={{ color: 'var(--primary)', fontFamily: "'JetBrains Mono', monospace" }}>
        {String(index).padStart(2, '0')}
      </span>
      <h4 className="font-black uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 'clamp(1.2rem, 2vw, 1.4rem)', color: 'var(--foreground)' }}>
        {title}
      </h4>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{desc}</p>
    </div>
  )
}
