import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

/* ─── BRAND ──────────────────────────────────────── */
const BRAND = 'Maison Céleste'
const BRAND_SHORT = 'M.C.'

/* ─── RESPONSIVE HOOK ────────────────────────────── */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= breakpoint)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [breakpoint])
  return isMobile
}

/* ─── ANIMATION PRESETS ──────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
}
const slideInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

/* ─────────────────────────────────────────────────────
   NAVBAR — Hamburger on mobile
───────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on link click
  const handleLinkClick = () => setMenuOpen(false)

  const linkStyle = {
    color: '#71717a', textDecoration: 'none', fontSize: '0.8rem',
    fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase',
    transition: 'color 0.3s ease', cursor: 'pointer',
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: isMobile ? '1rem 1.5rem' : (scrolled ? '0.8rem 3rem' : '1.4rem 3rem'),
        background: scrolled || menuOpen ? 'rgba(8, 8, 8, 0.95)' : 'transparent',
        backdropFilter: scrolled || menuOpen ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled || menuOpen ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: 'auto',
      }}
    >
      {/* Logo */}
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 700, letterSpacing: '-0.01em' }}>
        <span style={{ color: '#f59e0b' }}>Maison</span> <span style={{ color: '#e4e4e7' }}>Céleste</span>
      </div>

      {/* Desktop Links */}
      {!isMobile && (
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {['Menu', 'Chef', 'Gallery', 'Reserve'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}-section`} style={linkStyle}
              onMouseEnter={e => e.target.style.color = '#f59e0b'}
              onMouseLeave={e => e.target.style.color = '#71717a'}
            >{link}</a>
          ))}
          <a href="#order-section" style={{
            padding: '0.5rem 1.4rem', borderRadius: '9999px',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#000',
            fontSize: '0.75rem', fontWeight: 700, textDecoration: 'none',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
            onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; e.target.style.boxShadow = '0 0 25px rgba(245,158,11,0.4)' }}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = 'none' }}
          >Book Table</a>
        </div>
      )}

      {/* Mobile Hamburger */}
      {isMobile && (
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '5px' }}
          aria-label="Toggle menu"
        >
          <span style={{ display: 'block', width: '24px', height: '2px', background: '#f59e0b', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ display: 'block', width: '24px', height: '2px', background: '#f59e0b', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: 'block', width: '24px', height: '2px', background: '#f59e0b', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      )}

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobile && menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute', top: '100%', left: 0, right: 0,
              background: 'rgba(8,8,8,0.98)', backdropFilter: 'blur(30px)',
              padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            {['Menu', 'Chef', 'Gallery', 'Reserve'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}-section`} onClick={handleLinkClick}
                style={{ ...linkStyle, fontSize: '1rem', letterSpacing: '0.15em' }}
              >{link}</a>
            ))}
            <a href="#order-section" onClick={handleLinkClick} style={{
              padding: '0.8rem 1.5rem', borderRadius: '9999px', textAlign: 'center',
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#000',
              fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none',
              letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>Book Table</a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

/* ─────────────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef(null)
  const isMobile = useIsMobile()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="hero-section" style={{ height: '100vh', width: '100%', position: 'relative', overflow: 'hidden', pointerEvents: 'auto' }}>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, #0a0a0a, transparent)', zIndex: 2 }} />

      <motion.div style={{ y, opacity, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', position: 'relative', zIndex: 3, padding: isMobile ? '0 1.5rem' : '0 2rem' }}>
        {/* Subtitle line */}
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}
          style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}
        >
          <div style={{ width: isMobile ? '20px' : '40px', height: '1px', background: '#f59e0b' }} />
          <span style={{ fontSize: isMobile ? '0.6rem' : '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, textAlign: 'center' }}>
            Anti-Gravity Fine Dining
          </span>
          <div style={{ width: isMobile ? '20px' : '40px', height: '1px', background: '#f59e0b' }} />
        </motion.div>

        {/* Main Title */}
        <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? '3rem' : 'clamp(4rem, 10vw, 8rem)',
            fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 0.95,
            textAlign: 'center', marginBottom: '1.5rem',
            background: 'linear-gradient(180deg, #ffffff 0%, #a8a29e 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}
        >
          MAISON<br/>CÉLESTE
        </motion.h1>

        {/* Tagline */}
        <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp}
          style={{ fontSize: isMobile ? '0.9rem' : 'clamp(0.95rem, 2vw, 1.2rem)', color: '#71717a', fontWeight: 300, textAlign: 'center', maxWidth: '450px', lineHeight: 1.7, marginBottom: '2.5rem', padding: '0 1rem' }}
        >
          Where ingredients defy gravity and every dish is a performance piece.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a href="#menu-section" style={{
            padding: isMobile ? '0.8rem 1.8rem' : '0.9rem 2.2rem', borderRadius: '9999px',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#000',
            fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.4s ease',
            boxShadow: '0 0 30px rgba(245,158,11,0.25)',
          }}>Explore Menu</a>
          <a href="#gallery-section" style={{
            padding: isMobile ? '0.8rem 1.8rem' : '0.9rem 2.2rem', borderRadius: '9999px',
            border: '1px solid rgba(255,255,255,0.15)', color: '#a1a1aa',
            fontWeight: 500, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.4s ease', background: 'transparent',
          }}>View Gallery</a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="animate-bounce-slow"
        style={{ position: 'absolute', bottom: '2rem', left: '50%', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#52525b' }}>Scroll</span>
        <div style={{ width: '1px', height: '25px', background: 'linear-gradient(to bottom, #52525b, transparent)' }} />
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   PHILOSOPHY SECTION
───────────────────────────────────────────────────── */
function PhilosophySection() {
  const isMobile = useIsMobile()
  const stats = [
    { value: '3', label: 'Michelin Stars' },
    { value: '47', label: 'Signature Dishes' },
    { value: '12K', label: 'Happy Diners' },
    { value: '∞', label: 'Gravity Defied' },
  ]

  return (
    <section style={{ padding: isMobile ? '5rem 1.5rem' : '8rem 8%', pointerEvents: 'auto' }}>
      <div className="grid-responsive-2" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '30px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Our Philosophy</span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.2rem' : '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Cooking Is <br/><span style={{ color: '#f59e0b' }}>Performance Art</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#71717a', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1rem' }}>
            At Maison Céleste, we don't simply prepare meals — we orchestrate culinary symphonies. Every ingredient is suspended in mid-air, defying the laws of physics as it dances toward your plate.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} style={{ color: '#52525b', fontSize: '0.9rem', lineHeight: 1.8 }}>
            Founded in 2019 by Chef Laurent Deveraux, our restaurant has redefined what fine dining can be. Using cutting-edge molecular gastronomy and anti-gravity technology, we create experiences that engage all five senses.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid-stats">
          {stats.map((stat, i) => (
            <motion.div key={i} variants={scaleIn} custom={i}
              style={{
                padding: isMobile ? '1.5rem' : '2rem', borderRadius: '1.2rem', textAlign: 'center',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.4s ease',
              }}
            >
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 900, color: '#f59e0b', marginBottom: '0.3rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.7rem', color: '#52525b', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   MENU SECTION
───────────────────────────────────────────────────── */
function MenuSection() {
  const isMobile = useIsMobile()
  const dishes = [
    { name: 'Lévitation Fusilli', desc: 'Hand-rolled fusilli with San Marzano tomato reduction, fresh basil foam, and aged parmigiano shavings. Assembled in anti-gravity before your eyes.', price: '€48', image: '/images/pasta.png', tag: 'Signature' },
    { name: 'Gravité Wagyu', desc: 'A5 Wagyu tenderloin cooked sous-vide to perfection, served with black truffle jus, roasted heritage vegetables, and microgreen garnish.', price: '€89', image: '/images/steak.png', tag: 'Premium' },
    { name: 'Soufflé Céleste', desc: 'Dark chocolate soufflé with 24k gold leaf, Tahitian vanilla bean crème anglaise, and a berry compote. A gravity-defying dessert spectacle.', price: '€32', image: '/images/dessert.png', tag: 'Dessert' },
  ]

  return (
    <section id="menu-section" style={{ padding: isMobile ? '5rem 1.5rem' : '8rem 8%', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '3rem' : '5rem' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>La Carte</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.5rem' : '3.5rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            The Menu
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#52525b', fontSize: '1rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            Each dish is a masterpiece — meticulously crafted, theatrically presented, and unforgettably delicious.
          </motion.p>
        </div>

        {/* Dish Cards */}
        <div className="grid-responsive-3">
          {dishes.map((dish, i) => (
            <motion.div key={i} variants={fadeUp} custom={i + 3}
              style={{
                borderRadius: '1.5rem', overflow: 'hidden',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.5s ease', cursor: 'pointer',
              }}
            >
              <div style={{ width: '100%', height: isMobile ? '200px' : '240px', overflow: 'hidden', position: 'relative' }}>
                <img src={dish.image} alt={dish.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                <div style={{ position: 'absolute', top: '0.8rem', left: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '9999px', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f59e0b' }}>
                  {dish.tag}
                </div>
              </div>
              <div style={{ padding: isMobile ? '1.2rem' : '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem', gap: '0.5rem' }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700 }}>{dish.name}</h3>
                  <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.2rem', fontWeight: 800, color: '#f59e0b', whiteSpace: 'nowrap' }}>{dish.price}</span>
                </div>
                <p style={{ color: '#71717a', fontSize: '0.82rem', lineHeight: 1.6 }}>{dish.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   CHEF SECTION — Real image
───────────────────────────────────────────────────── */
function ChefSection() {
  const isMobile = useIsMobile()

  return (
    <section id="chef-section" style={{ padding: isMobile ? '5rem 1.5rem' : '8rem 8%', pointerEvents: 'auto' }}>
      <div className="grid-responsive-2" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Chef Image */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={slideInLeft} style={{ position: 'relative', order: isMobile ? 2 : 1 }}>
          <div style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
            <img src="/images/chef.png" alt="Chef Laurent Deveraux" loading="lazy" style={{ width: '100%', height: isMobile ? '350px' : '520px', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
          </div>
          {/* Badge */}
          <div style={{
            position: 'absolute', bottom: isMobile ? '-1rem' : '-1.5rem', right: isMobile ? '0.5rem' : '-1rem',
            padding: isMobile ? '0.8rem 1.2rem' : '1.2rem 1.8rem', borderRadius: '1rem',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            boxShadow: '0 15px 40px rgba(245,158,11,0.3)',
          }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: isMobile ? '1.2rem' : '1.6rem', fontWeight: 900, color: '#000', lineHeight: 1 }}>15+</div>
            <div style={{ fontSize: '0.55rem', fontWeight: 600, color: 'rgba(0,0,0,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Years of Art</div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} style={{ order: isMobile ? 1 : 2 }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '30px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Le Maestro</span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.2rem' : '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Chef Laurent<br/><span style={{ color: '#f59e0b' }}>Deveraux</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#a1a1aa', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.2rem' }}>
            A visionary who trained under the world's most prestigious culinary masters in Lyon, Tokyo, and Copenhagen. Chef Deveraux brings 15 years of innovation to every plate.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} style={{ color: '#52525b', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem', fontStyle: 'italic' }}>
            "Je ne pose pas la nourriture dans l'assiette. Je la laisse <em>trouver</em> son assiette. Quand un ingrédient flotte, il est libre — et la liberté est l'essence de la vraie saveur."
          </motion.p>
          <motion.div variants={fadeUp} custom={4} style={{ display: 'flex', gap: isMobile ? '1rem' : '2rem', flexWrap: 'wrap' }}>
            {[
              { icon: '🏆', text: '3× James Beard Award' },
              { icon: '⭐', text: "World's 50 Best" },
              { icon: '🍳', text: 'Molecular Gastronomy' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                <span style={{ fontSize: '0.7rem', color: '#71717a', fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   GALLERY SECTION
───────────────────────────────────────────────────── */
function GallerySection() {
  const isMobile = useIsMobile()

  return (
    <section id="gallery-section" style={{ padding: isMobile ? '5rem 1.5rem' : '8rem 4%', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>L'Espace</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.5rem' : '3.5rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            Our Universe
          </motion.h2>
        </div>

        <motion.div variants={scaleIn}>
          <div style={{ borderRadius: isMobile ? '1rem' : '2rem', overflow: 'hidden', position: 'relative', boxShadow: '0 40px 80px rgba(0,0,0,0.5)' }}>
            <img src="/images/interior.png" alt="Maison Céleste Interior" loading="lazy" style={{ width: '100%', height: isMobile ? '250px' : '480px', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.6), transparent 50%, rgba(0,0,0,0.6))' }} />
            {!isMobile && (
              <>
                <div style={{ position: 'absolute', bottom: '2.5rem', left: '3rem', zIndex: 2 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.3rem' }}>48 Seats</div>
                  <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>Intimate dining with panoramic views</div>
                </div>
                <div style={{ position: 'absolute', bottom: '2.5rem', right: '3rem', zIndex: 2, textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.3rem' }}>Open Kitchen</div>
                  <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>Watch the anti-gravity magic live</div>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────────────── */
function TestimonialsSection() {
  const isMobile = useIsMobile()
  const reviews = [
    { quote: "I've dined at every 3-star restaurant in Europe. Maison Céleste is in a league of its own. The anti-gravity plating isn't a gimmick — it's genuine art.", author: 'Elena Marchetti', role: 'Food Critic, Le Monde' },
    { quote: "Chef Deveraux doesn't cook. He conducts. Watching ingredients float and assemble themselves was the most magical dining experience of my life.", author: 'James Liu', role: 'Editor, Bon Appétit' },
    { quote: "The Wagyu floated three inches above my plate for ten seconds before gently landing. I cried. The flavor was even more transcendent than the presentation.", author: 'Sarah Okonkwo', role: 'Michelin Guide Inspector' },
  ]

  return (
    <section style={{ padding: isMobile ? '5rem 1.5rem' : '8rem 8%', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: isMobile ? '2.5rem' : '4rem' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Témoignages</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.2rem' : '3rem', fontWeight: 900 }}>
            What They Say
          </motion.h2>
        </div>

        <div className="grid-responsive-3">
          {reviews.map((review, i) => (
            <motion.div key={i} variants={fadeUp} custom={i + 2}
              style={{
                padding: isMobile ? '1.8rem' : '2.5rem', borderRadius: '1.5rem',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '3.5rem', lineHeight: 1, color: 'rgba(245,158,11,0.15)', marginBottom: '-0.5rem', fontWeight: 900 }}>"</div>
              <p style={{ color: '#a1a1aa', fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '1.5rem', fontStyle: 'italic' }}>{review.quote}</p>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#e4e4e7' }}>{review.author}</div>
                <div style={{ fontSize: '0.7rem', color: '#52525b', marginTop: '0.2rem' }}>{review.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   ORDER / RESERVATION
───────────────────────────────────────────────────── */
function OrderSection() {
  const [ordered, setOrdered] = useState(false)
  const isMobile = useIsMobile()

  return (
    <section id="order-section" style={{ padding: isMobile ? '6rem 1.5rem' : '10rem 8%', pointerEvents: 'auto', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: isMobile ? '300px' : '600px', height: isMobile ? '300px' : '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}
      >
        <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Réservation</span>
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
        </motion.div>

        <motion.h2 variants={fadeUp} custom={1} style={{
          fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '2.2rem' : 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          Prêt Pour le Décollage?
        </motion.h2>

        <motion.p variants={fadeUp} custom={2} style={{ color: '#71717a', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem', padding: '0 1rem' }}>
          Reserve your table and witness the anti-gravity dining revolution. Click below to summon our chef and watch the magic unfold.
        </motion.p>

        <motion.div variants={fadeUp} custom={3}>
          <button id="order-button" onClick={() => setOrdered(true)}
            style={{
              padding: isMobile ? '1rem 2.5rem' : '1.2rem 3.5rem', fontSize: '0.85rem', fontWeight: 800,
              letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none',
              borderRadius: '9999px', cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
              background: ordered ? 'linear-gradient(135deg, #16a34a, #22c55e)' : 'linear-gradient(135deg, #f59e0b, #ef4444)',
              color: ordered ? '#fff' : '#000',
              boxShadow: ordered ? '0 0 40px rgba(22,163,74,0.4)' : '0 0 40px rgba(245,158,11,0.3)',
              transition: 'all 0.5s ease',
            }}
          >
            {ordered ? '✦ Chef is On The Way ✦' : 'Order Now'}
          </button>
        </motion.div>

        {ordered && (
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ color: '#22c55e', fontSize: '0.85rem', marginTop: '1.5rem', fontWeight: 500 }}
          >
            Le chef prépare votre expérience anti-gravité...
          </motion.p>
        )}
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────── */
function Footer() {
  const isMobile = useIsMobile()

  return (
    <footer style={{ padding: isMobile ? '3rem 1.5rem 2rem' : '4rem 8% 3rem', borderTop: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'auto' }}>
      <div className="grid-footer" style={{ maxWidth: '1200px', margin: '0 auto', marginBottom: '2rem' }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? '1.3rem' : '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
            <span style={{ color: '#f59e0b' }}>Maison</span> Céleste
          </div>
          <p style={{ color: '#52525b', fontSize: '0.82rem', lineHeight: 1.7, maxWidth: '300px' }}>
            The world's first anti-gravity fine dining restaurant. Defying physics, one dish at a time.
          </p>
        </div>
        <div>
          <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1rem' }}>Horaires</h4>
          <div style={{ color: '#71717a', fontSize: '0.82rem', lineHeight: 2 }}>
            <div>Lun – Ven: 18h – 23h</div>
            <div>Samedi: 17h – 00h</div>
            <div>Dimanche: Événements Privés</div>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1rem' }}>Contact</h4>
          <div style={{ color: '#71717a', fontSize: '0.82rem', lineHeight: 2 }}>
            <div>+33 1 42 00 CÉLESTE</div>
            <div>bonjour@maisonceleste.fr</div>
            <div>42 Rue de la Lévitation, Paris</div>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1rem' }}>Suivez-nous</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {['Instagram', 'Twitter/X', 'TikTok', 'YouTube'].map(s => (
              <a key={s} href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = '#f59e0b'}
                onMouseLeave={e => e.target.style.color = '#71717a'}
              >{s}</a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.68rem', color: '#3f3f46' }}>© 2026 Maison Céleste. Tous droits réservés.</span>
        <span style={{ fontSize: '0.68rem', color: '#3f3f46' }}>Conçu avec la technologie anti-gravité ✦</span>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────────────
   MAIN OVERLAY
───────────────────────────────────────────────────── */
export default function Overlay() {
  return (
    <div style={{ width: '100%', pointerEvents: 'none' }}>
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <MenuSection />
      <div style={{ height: '10vh' }} />
      <ChefSection />
      <div style={{ height: '8vh' }} />
      <GallerySection />
      <TestimonialsSection />
      <OrderSection />
      <Footer />
    </div>
  )
}
