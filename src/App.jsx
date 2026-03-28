import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { List, X, Star, WhatsappLogo, Phone, MapPin, Clock, Leaf, Drop, Flower, HandPalm, Sparkle, InstagramLogo, Quotes, CaretLeft, CaretRight } from '@phosphor-icons/react'

const biz = {
  name: 'Vittae Spa', tagline: 'O Melhor Spa em Florianópolis',
  phone: '', whatsapp: '', instagram: '@vittaespa',
  address: 'Rua do Marisco, 550 - Mezanino, Ingleses Norte, Florianópolis - SC, 88058-090',
  hours: 'Seg-Sáb: 9h às 21h | Dom: Fechado',
  rating: 4.8, reviews: 250,
}

const services = [
  { icon: 'HandPalm', title: 'Massagens', desc: 'Relaxante, desportiva, pedras quentes, bambuterapia e mais de 10 técnicas com profissionais certificados.' },
  { icon: 'Drop', title: 'Banhos Terapêuticos', desc: 'Hidromassagem com jatos, água aquecida e cromoterapia para relaxamento profundo do corpo e mente.' },
  { icon: 'Sparkle', title: 'Tratamentos Faciais', desc: 'Limpeza de pele, hidratação profunda, peeling e rejuvenescimento com tecnologia avançada.' },
  { icon: 'Flower', title: 'Rituais & Day Spa', desc: 'Pacotes completos de Day Spa com combinações personalizadas para uma experiência sensorial única.' },
  { icon: 'Leaf', title: 'Spa Corporativo', desc: 'Serviço móvel para empresas com tratamentos especializados, horários flexíveis e preços diferenciados.' },
]

const icons = { HandPalm, Drop, Sparkle, Flower, Leaf }

const reviews = [
  { name: 'Camila V.', text: 'Ambiente maravilhoso, equipe extremamente profissional. A massagem relaxante foi a melhor que já fiz. Saí renovada!', r: 5 },
  { name: 'Mariana F.', text: 'O Day Spa é uma experiência incrível! Fiz o pacote completo com banho, massagem e tratamento facial. Perfeito para desestressar.', r: 5 },
  { name: 'Luciana T.', text: 'Atendimento impecável e ambiente zen. Os banhos com cromoterapia são divinos. Recomendo de olhos fechados!', r: 5 },
]

function S({ children, id, bg }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
      style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)', background: bg || 'transparent' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>{children}</div>
    </motion.section>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cur, setCur] = useState(0)

  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  const navLinks = ['Tratamentos', 'Experiência', 'Depoimentos', 'Contato']
  const navIds = ['tratamentos', 'experiencia', 'depoimentos', 'contato']

  return (
    <>
      {/* NAVBAR */}
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '0 clamp(1rem,4vw,3rem)', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(245,242,239,0.95)' : 'rgba(245,242,239,0.7)', backdropFilter: 'blur(16px)', borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent', transition: 'all 0.4s' }}>
        <a href="#hero" style={{ fontFamily: 'var(--heading)', fontSize: 22, color: 'var(--text)' }}>Vittae <span style={{ color: 'var(--primary)' }}>Spa</span></a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div className="dsk-nav" style={{ display: 'flex', gap: '1.5rem' }}>
            {navLinks.map((l, i) => <a key={i} href={`#${navIds[i]}`} style={{ fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 600 }}>{l}</a>)}
          </div>
          <a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
            style={{ background: 'var(--primary)', color: '#fff', padding: '10px 24px', borderRadius: 100, fontSize: 13, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', transition: 'transform 0.3s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            Agendar Sessão
          </a>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', color: 'var(--text)' }}>{menuOpen ? <X size={28} /> : <List size={28} />}</button>
        </nav>
      </motion.header>

      <AnimatePresence>{menuOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{ position: 'fixed', inset: 0, top: 80, background: 'rgba(245,242,239,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
          {navLinks.map((l, i) => <a key={i} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: 'var(--heading)', fontSize: 28, color: 'var(--text)' }}>{l}</a>)}
        </motion.div>
      )}</AnimatePresence>

      {/* HERO - zen atmosphere */}
      <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #f5f2ef 0%, #d4e6dc 40%, #a8c5b8 100%)', paddingTop: 80 }}>
        {/* Floating zen circles */}
        <motion.div animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '15%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(91,122,107,0.08), transparent 70%)' }} />
        <motion.div animate={{ y: [0, 15, 0], scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 2 }}
          style={{ position: 'absolute', bottom: '20%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,197,184,0.12), transparent 70%)' }} />

        <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem clamp(1.5rem,5vw,3rem)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.75)', padding: '8px 20px', borderRadius: 100, marginBottom: '2rem', backdropFilter: 'blur(8px)' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={14} weight="fill" style={{ color: '#d4a843' }} />)}
            <span style={{ fontSize: 13, color: 'var(--text-light)' }}>{biz.rating} — {biz.reviews} avaliações</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
            style={{ marginBottom: '1.5rem' }}>
            <Leaf size={48} weight="duotone" style={{ color: 'var(--primary)', margin: '0 auto 1rem' }} />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1 }}
            style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 400, lineHeight: 1.1, color: 'var(--text)', marginBottom: '1.5rem' }}>
            Renove corpo, mente<br /><em style={{ color: 'var(--primary)' }}>e alma</em>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', color: 'var(--text-light)', maxWidth: 520, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Mais de 30 tratamentos especializados em um ambiente de paz e tranquilidade em Ingleses, Florianópolis.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--primary)', color: '#fff', padding: '16px 36px', borderRadius: 100, fontSize: 14, fontWeight: 700, textTransform: 'uppercase', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(91,122,107,0.35)' }}
              onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
              Agendar Sessão
            </a>
            <a href="#tratamentos" style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid var(--border)', color: 'var(--text)', padding: '16px 36px', borderRadius: 100, fontSize: 14, fontWeight: 600, textTransform: 'uppercase' }}>
              Ver Tratamentos
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
          style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Explore</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--primary), transparent)' }} />
        </motion.div>
      </section>

      {/* SERVICES */}
      <S id="tratamentos">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 700 }}>Tratamentos</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--text)', marginBottom: '1rem' }}>Mais de 8 especialidades</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-light)', maxWidth: 550, margin: '0 auto', lineHeight: 1.7 }}>Cada tratamento é pensado para proporcionar bem-estar completo com equipamentos modernos e profissionais certificados.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ background: 'var(--surface)', borderRadius: 20, padding: 'clamp(1.5rem,3vw,2rem)', border: '1px solid var(--border)', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(91,122,107,0.1)' }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, rgba(91,122,107,0.12), rgba(168,197,184,0.08))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Icon size={26} weight="duotone" style={{ color: 'var(--primary)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--heading)', fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text)' }}>{s.title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-light)' }}>{s.desc}</p>
              </motion.div>
            )
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary)', color: '#fff', padding: '14px 32px', borderRadius: 100, fontSize: 13, fontWeight: 700, textTransform: 'uppercase', transition: 'transform 0.3s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            Agendar Tratamento
          </a>
        </div>
      </S>

      {/* ZEN EXPERIENCE SECTION */}
      <S id="experiencia" bg="linear-gradient(180deg, #e8ede9 0%, var(--bg) 100%)">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(2rem,5vw,4rem)', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 700 }}>A Experiência</p>
            <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,2.5rem)', color: 'var(--text)', marginBottom: '1.25rem', lineHeight: 1.15 }}>
              Um refúgio de <em style={{ color: 'var(--primary)' }}>paz</em> na ilha
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-light)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              O Vittae Spa oferece sessões de day spa, terapias, massagens, banhos e rituais, além de sessões especiais para noivas, crianças, empresas e eventos. São mais de 30 tipos de serviços com equipamentos modernos incluindo banheiras com jatos de hidromassagem, água aquecida e cromoterapia.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Day Spa Individual e Casal', 'Sessões para Noivas', 'Spa Infantil', 'Eventos Corporativos'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Leaf size={18} weight="duotone" style={{ color: 'var(--accent-dark)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.95rem', color: 'var(--text)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            style={{ aspectRatio: '4/5', borderRadius: 24, overflow: 'hidden', background: 'linear-gradient(135deg, #a8c5b8, #5b7a6b, #3d5c4e)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.2), transparent 50%)' }} />
          </motion.div>
        </div>
      </S>

      {/* TESTIMONIALS */}
      <S id="depoimentos">
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 700 }}>Depoimentos</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--text)', marginBottom: '2.5rem' }}>Clientes transformados</h2>
          <AnimatePresence mode="wait">
            <motion.div key={cur} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
              style={{ background: 'var(--surface)', borderRadius: 24, padding: 'clamp(2rem,4vw,3rem)', border: '1px solid var(--border)' }}>
              <Quotes size={36} weight="fill" style={{ color: 'rgba(168,197,184,0.4)', marginBottom: '1rem' }} />
              <p style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(1.1rem,2.5vw,1.35rem)', fontStyle: 'italic', lineHeight: 1.7, color: 'var(--text)', marginBottom: '1.5rem' }}>"{reviews[cur].text}"</p>
              <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginBottom: '0.75rem' }}>{[...Array(5)].map((_, i) => <Star key={i} size={14} weight="fill" style={{ color: '#d4a843' }} />)}</div>
              <p style={{ fontWeight: 700, color: 'var(--text)' }}>{reviews[cur].name}</p>
            </motion.div>
          </AnimatePresence>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button onClick={() => setCur(c => (c - 1 + reviews.length) % reviews.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', background: 'var(--surface)' }}><CaretLeft size={18} weight="bold" /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{reviews.map((_, i) => <button key={i} onClick={() => setCur(i)} style={{ width: cur === i ? 24 : 8, height: 8, borderRadius: 100, background: cur === i ? 'var(--primary)' : 'var(--border)', transition: 'all 0.3s' }} />)}</div>
            <button onClick={() => setCur(c => (c + 1) % reviews.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', background: 'var(--surface)' }}><CaretRight size={18} weight="bold" /></button>
          </div>
          <div style={{ marginTop: '2rem' }}>
            <a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary)', color: '#fff', padding: '14px 32px', borderRadius: 100, fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>
              Quero essa experiência
            </a>
          </div>
        </div>
      </S>

      {/* CONTACT */}
      <S id="contato" bg="linear-gradient(180deg, var(--bg) 0%, #d4e6dc 100%)">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 700 }}>Contato</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', color: 'var(--text)' }}>Agende sua sessão</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
            style={{ background: 'var(--primary)', borderRadius: 20, padding: '2rem', color: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <Sparkle size={36} weight="fill" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Agendamento Online</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Reserve pelo Fresha com horários disponíveis em tempo real.</p>
          </a>
          <a href="https://www.instagram.com/vittaespa/" target="_blank" rel="noopener noreferrer"
            style={{ background: 'var(--surface)', borderRadius: 20, padding: '2rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <InstagramLogo size={36} weight="duotone" style={{ color: '#e1306c' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)' }}>Instagram</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{biz.instagram}</p>
          </a>
          <div style={{ background: 'var(--surface)', borderRadius: 20, padding: '2rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <MapPin size={36} weight="duotone" style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)' }}>Localização</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.6 }}>{biz.address}</p>
          </div>
          <div style={{ background: 'var(--surface)', borderRadius: 20, padding: '2rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Clock size={36} weight="duotone" style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)' }}>Horário</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{biz.hours}</p>
          </div>
        </div>
      </S>

      {/* FOOTER */}
      <footer style={{ background: '#2d3d35', color: '#fff', padding: 'clamp(3rem,6vw,4rem) clamp(1.5rem,5vw,3rem) 2rem' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--heading)', fontSize: 18, marginBottom: 4 }}>Vittae <span style={{ color: 'var(--accent)' }}>Spa</span></p>
            <p style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5 }}>O Melhor Spa em Florianópolis</p>
          </div>
          <p style={{ fontSize: '0.75rem', opacity: 0.4 }}>&copy; {new Date().getFullYear()} Vittae Spa. Todos os direitos reservados.</p>
          <a href="#/manual-da-marca" style={{ fontSize: '0.75rem', opacity: 0.4 }}>Manual da Marca</a>
        </div>
      </footer>

      {/* WhatsApp Float - links to Fresha since no WhatsApp */}
      <motion.a href="https://www.fresha.com/lvp/vittae-spa-znJLVg" target="_blank" rel="noopener noreferrer"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: 'spring' }}
        style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 900, width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #5b7a6b, #3d5c4e)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 20px rgba(91,122,107,0.4)', transition: 'transform 0.3s' }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
        <Sparkle size={28} weight="fill" />
      </motion.a>

      <style>{`
        @media (max-width: 900px) { .dsk-nav { display: none !important; } .hamburger { display: block !important; } }
      `}</style>
    </>
  )
}
