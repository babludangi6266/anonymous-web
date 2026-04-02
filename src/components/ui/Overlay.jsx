import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

/* ─────────────────────────────────────────────────────
   ANIMATION PRESETS
───────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
  })
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2 } }
}

const slideInLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
}

const slideInRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

/* ─────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: scrolled ? '0.8rem 3rem' : '1.4rem 3rem',
    background: scrolled ? 'rgba(8, 8, 8, 0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(24px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
    transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
    pointerEvents: 'auto',
  }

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
      style={navStyle}
    >
      <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
        <span style={{ color: '#f59e0b' }}>S</span>uto
        <span style={{ color: '#f59e0b', marginLeft: '0.4rem' }}>C</span>afe
      </div>
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        {['Menu', 'Chef', 'Gallery', 'Reserve'].map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}-section`}
            style={linkStyle}
            onMouseEnter={e => e.target.style.color = '#f59e0b'}
            onMouseLeave={e => e.target.style.color = '#71717a'}
          >
            {link}
          </a>
        ))}
        <a
          href="#order-section"
          style={{
            padding: '0.5rem 1.4rem', borderRadius: '9999px',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            color: '#000', fontSize: '0.75rem', fontWeight: 700,
            textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          }}
          onMouseEnter={e => { e.target.style.transform = 'scale(1.05)'; e.target.style.boxShadow = '0 0 25px rgba(245,158,11,0.4)' }}
          onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = 'none' }}
        >
          Book Table
        </a>
      </div>
    </motion.nav>
  )
}

/* ─────────────────────────────────────────────────────
   HERO SECTION — Cinematic Full-Screen
───────────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="hero-section" style={{ height: '100vh', width: '100%', position: 'relative', overflow: 'hidden', pointerEvents: 'auto' }}>
      {/* Gradient overlay at bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, #0a0a0a, transparent)', zIndex: 2 }} />

      <motion.div style={{ y, opacity, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', position: 'relative', zIndex: 3 }}>
        {/* Subtitle */}
        <motion.div
          initial="hidden" animate="visible" custom={0} variants={fadeUp}
          style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}
        >
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>
            Anti-Gravity Fine Dining
          </span>
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial="hidden" animate="visible" custom={1} variants={fadeUp}
          style={{
            fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(4rem, 12vw, 9rem)',
            fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.9,
            textAlign: 'center', marginBottom: '1.5rem',
            background: 'linear-gradient(180deg, #ffffff 0%, #a8a29e 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}
        >
          SUTO<br/>CAFE
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial="hidden" animate="visible" custom={2} variants={fadeUp}
          style={{ fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', color: '#71717a', fontWeight: 300, textAlign: 'center', maxWidth: '450px', lineHeight: 1.7, marginBottom: '3rem' }}
        >
          Where ingredients defy gravity and every dish is a performance piece.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial="hidden" animate="visible" custom={3} variants={fadeUp}
          style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <a href="#menu-section" style={{
            padding: '0.9rem 2.2rem', borderRadius: '9999px',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: '#000',
            fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.4s ease',
            boxShadow: '0 0 30px rgba(245,158,11,0.25)',
          }}
            onMouseEnter={e => { e.target.style.transform = 'scale(1.06)'; e.target.style.boxShadow = '0 0 50px rgba(245,158,11,0.4)' }}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 0 30px rgba(245,158,11,0.25)' }}
          >
            Explore Menu
          </a>
          <a href="#gallery-section" style={{
            padding: '0.9rem 2.2rem', borderRadius: '9999px',
            border: '1px solid rgba(255,255,255,0.15)', color: '#a1a1aa',
            fontWeight: 500, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.4s ease', background: 'transparent',
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'rgba(245,158,11,0.5)'; e.target.style.color = '#f59e0b' }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.color = '#a1a1aa' }}
          >
            View Gallery
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="animate-bounce-slow"
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#52525b' }}>Scroll</span>
        <div style={{ width: '1px', height: '30px', background: 'linear-gradient(to bottom, #52525b, transparent)' }} />
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   PHILOSOPHY SECTION — Stats + Quote
───────────────────────────────────────────────────── */
function PhilosophySection() {
  const stats = [
    { value: '3', label: 'Michelin Stars' },
    { value: '47', label: 'Signature Dishes' },
    { value: '12K', label: 'Happy Diners' },
    { value: '∞', label: 'Gravity Defied' },
  ]

  return (
    <section style={{ padding: '8rem 8%', pointerEvents: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Left — Text */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '30px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Our Philosophy</span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Cooking Is <br/>
            <span style={{ color: '#f59e0b' }}>Performance Art</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#71717a', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1rem' }}>
            At Suto Cafe, we don't simply prepare meals — we orchestrate culinary symphonies. Every ingredient is suspended in mid-air, defying the laws of physics as it dances toward your plate.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} style={{ color: '#52525b', fontSize: '0.9rem', lineHeight: 1.8 }}>
            Founded in 2019 by Chef Marco Sutori, our restaurant has redefined what fine dining can be. Using cutting-edge molecular gastronomy and anti-gravity technology, we create experiences that engage all five senses.
          </motion.p>
        </motion.div>

        {/* Right — Stats Grid */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i} variants={scaleIn} custom={i}
              style={{
                padding: '2rem', borderRadius: '1.2rem', textAlign: 'center',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.2)'; e.currentTarget.style.background = 'rgba(245,158,11,0.03)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
            >
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2.5rem', fontWeight: 900, color: '#f59e0b', marginBottom: '0.3rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.72rem', color: '#52525b', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500 }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   MENU SECTION — Food Cards with Images
───────────────────────────────────────────────────── */
function MenuSection() {
  const dishes = [
    { name: 'Zero-G Fusilli', desc: 'Hand-rolled fusilli with San Marzano tomato reduction, fresh basil foam, and aged parmigiano shavings. Assembled in anti-gravity before your eyes.', price: '$48', image: '/images/pasta.png', tag: 'Signature' },
    { name: 'Floating Wagyu', desc: 'A5 Wagyu tenderloin cooked sous-vide to perfection, served with truffle jus, roasted heritage vegetables, and microgreen garnish.', price: '$89', image: '/images/steak.png', tag: 'Premium' },
    { name: 'Celestial Soufflé', desc: 'Dark chocolate soufflé with 24k gold leaf, berry compote, and vanilla bean crème anglaise. A gravity-defying dessert spectacle.', price: '$32', image: '/images/dessert.png', tag: 'Dessert' },
  ]

  return (
    <section id="menu-section" style={{ padding: '8rem 8%', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Curated Selection</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            The Menu
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#52525b', fontSize: '1rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            Each dish is a masterpiece — meticulously crafted, theatrically presented, and unforgettably delicious.
          </motion.p>
        </div>

        {/* Dish Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {dishes.map((dish, i) => (
            <motion.div
              key={i} variants={fadeUp} custom={i + 3}
              style={{
                borderRadius: '1.5rem', overflow: 'hidden',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                transition: 'all 0.5s ease', cursor: 'pointer', position: 'relative',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'; e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              {/* Image */}
              <div style={{ width: '100%', height: '240px', overflow: 'hidden', position: 'relative' }}>
                <img src={dish.image} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                {/* Tag */}
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', padding: '0.3rem 0.9rem', borderRadius: '9999px', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f59e0b' }}>
                  {dish.tag}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                  <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.3rem', fontWeight: 700 }}>{dish.name}</h3>
                  <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.3rem', fontWeight: 800, color: '#f59e0b' }}>{dish.price}</span>
                </div>
                <p style={{ color: '#71717a', fontSize: '0.85rem', lineHeight: 1.6 }}>{dish.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   CHEF SECTION — Full-Width Feature with Real Image
───────────────────────────────────────────────────── */
function ChefSection() {
  return (
    <section id="chef-section" style={{ padding: '8rem 8%', pointerEvents: 'auto' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
        {/* Chef Image */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
          variants={slideInLeft}
          style={{ position: 'relative' }}
        >
          <div style={{
            borderRadius: '2rem', overflow: 'hidden', position: 'relative',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          }}>
            <img src="/images/chef.png" alt="Chef Marco Sutori" style={{ width: '100%', height: '550px', objectFit: 'cover', display: 'block' }} />
            {/* Overlay gradient */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
          </div>
          {/* Floating badge */}
          <div style={{
            position: 'absolute', bottom: '-1.5rem', right: '-1rem',
            padding: '1.2rem 1.8rem', borderRadius: '1rem',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            boxShadow: '0 15px 40px rgba(245,158,11,0.3)',
          }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.6rem', fontWeight: 900, color: '#000', lineHeight: 1 }}>15+</div>
            <div style={{ fontSize: '0.6rem', fontWeight: 600, color: 'rgba(0,0,0,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Years of Art</div>
          </div>
        </motion.div>

        {/* Chef Bio */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '30px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>The Mastermind</span>
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Chef Marco<br/><span style={{ color: '#f59e0b' }}>Sutori</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#a1a1aa', fontSize: '1rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
            A visionary who trained under the world's most prestigious culinary masters in Tokyo, Paris, and Copenhagen. Chef Sutori brings 15 years of innovation to every plate.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} style={{ color: '#52525b', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '2rem' }}>
            "I don't believe in putting food on a plate. I believe in making food <em>find</em> its plate. When an ingredient floats, it's free — and freedom is the essence of true flavor."
          </motion.p>
          <motion.div variants={fadeUp} custom={4} style={{ display: 'flex', gap: '2rem' }}>
            {[
              { icon: '🏆', text: '3× James Beard Award' },
              { icon: '⭐', text: "World's 50 Best" },
              { icon: '🍳', text: 'Molecular Gastronomy Pioneer' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <span style={{ fontSize: '0.75rem', color: '#71717a', fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   GALLERY SECTION — Immersive Interior
───────────────────────────────────────────────────── */
function GallerySection() {
  return (
    <section id="gallery-section" style={{ padding: '8rem 0', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem', padding: '0 8%' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>The Space</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1rem' }}>
            Our Universe
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} style={{ color: '#52525b', fontSize: '1rem', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            An intimate setting designed to immerse you in the anti-gravity experience from the moment you walk in.
          </motion.p>
        </div>

        {/* Full-width image */}
        <motion.div variants={scaleIn} style={{ padding: '0 4%' }}>
          <div style={{
            borderRadius: '2rem', overflow: 'hidden', position: 'relative',
            boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
          }}>
            <img src="/images/interior.png" alt="Suto Cafe Interior" style={{ width: '100%', height: '500px', objectFit: 'cover', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.5), transparent 50%, rgba(0,0,0,0.5))' }} />
            {/* Overlay text */}
            <div style={{ position: 'absolute', bottom: '3rem', left: '4rem', zIndex: 2 }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>48 Seats</div>
              <div style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>Intimate dining room with panoramic views</div>
            </div>
            <div style={{ position: 'absolute', bottom: '3rem', right: '4rem', zIndex: 2, textAlign: 'right' }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Open Kitchen</div>
              <div style={{ fontSize: '0.85rem', color: '#a1a1aa' }}>Watch the anti-gravity magic happen live</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   TESTIMONIALS SECTION
───────────────────────────────────────────────────── */
function TestimonialsSection() {
  const reviews = [
    { quote: "I've dined at every 3-star restaurant in Europe. Suto Cafe is in a league of its own. The anti-gravity plating isn't a gimmick — it's genuine art.", author: 'Elena Marchetti', role: 'Food Critic, The Times' },
    { quote: "Chef Sutori doesn't cook. He conducts. Watching ingredients float and assemble themselves was the most magical dining experience of my life.", author: 'James Liu', role: 'Editor, Bon Appétit' },
    { quote: "The Wagyu floated three inches above my plate for ten seconds before gently landing. I cried. The flavor was even more transcendent than the presentation.", author: 'Sarah Okonkwo', role: 'Michelin Guide Inspector' },
  ]

  return (
    <section style={{ padding: '8rem 8%', pointerEvents: 'auto' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Voices</span>
            <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          </motion.div>
          <motion.h2 variants={fadeUp} custom={1} style={{ fontFamily: 'Outfit, sans-serif', fontSize: '3rem', fontWeight: 900, letterSpacing: '-0.03em' }}>
            What They Say
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {reviews.map((review, i) => (
            <motion.div
              key={i} variants={fadeUp} custom={i + 2}
              style={{
                padding: '2.5rem', borderRadius: '1.5rem',
                background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.4s ease', position: 'relative',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.15)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)' }}
            >
              {/* Quote mark */}
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '4rem', lineHeight: 1, color: 'rgba(245,158,11,0.15)', marginBottom: '-1rem', fontWeight: 900 }}>"</div>
              <p style={{ color: '#a1a1aa', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem', fontStyle: 'italic' }}>{review.quote}</p>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#e4e4e7' }}>{review.author}</div>
                <div style={{ fontSize: '0.72rem', color: '#52525b', marginTop: '0.2rem' }}>{review.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────
   ORDER / RESERVATION SECTION
───────────────────────────────────────────────────── */
function OrderSection() {
  const [ordered, setOrdered] = useState(false)

  return (
    <section id="order-section" style={{ padding: '10rem 8%', pointerEvents: 'auto', position: 'relative' }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}
        style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}
      >
        <motion.div variants={fadeUp} custom={0} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600 }}>Experience It</span>
          <div style={{ width: '40px', height: '1px', background: '#f59e0b' }} />
        </motion.div>

        <motion.h2 variants={fadeUp} custom={1} style={{
          fontFamily: 'Outfit, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          Ready For Liftoff?
        </motion.h2>

        <motion.p variants={fadeUp} custom={2} style={{ color: '#71717a', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
          Reserve your table and witness the anti-gravity dining revolution.
          Click below to summon our chef and watch the magic unfold.
        </motion.p>

        <motion.div variants={fadeUp} custom={3}>
          <button
            id="order-button"
            onClick={() => setOrdered(true)}
            style={{
              padding: '1.2rem 3.5rem', fontSize: '0.85rem', fontWeight: 800,
              letterSpacing: '0.15em', textTransform: 'uppercase', border: 'none',
              borderRadius: '9999px', cursor: 'pointer', fontFamily: 'Outfit, sans-serif',
              background: ordered ? 'linear-gradient(135deg, #16a34a, #22c55e)' : 'linear-gradient(135deg, #f59e0b, #ef4444)',
              color: ordered ? '#fff' : '#000',
              boxShadow: ordered
                ? '0 0 40px rgba(22,163,74,0.4), 0 0 80px rgba(22,163,74,0.15)'
                : '0 0 40px rgba(245,158,11,0.3), 0 0 80px rgba(245,158,11,0.1)',
              transition: 'all 0.5s ease', transform: 'scale(1)',
            }}
            onMouseEnter={e => { if (!ordered) { e.target.style.transform = 'scale(1.08)'; e.target.style.boxShadow = '0 0 60px rgba(245,158,11,0.5), 0 0 120px rgba(245,158,11,0.2)' }}}
            onMouseLeave={e => { e.target.style.transform = 'scale(1)'; if (!ordered) e.target.style.boxShadow = '0 0 40px rgba(245,158,11,0.3), 0 0 80px rgba(245,158,11,0.1)' }}
          >
            {ordered ? '✦ Chef is On The Way ✦' : 'Order Now'}
          </button>
        </motion.div>

        {ordered && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            style={{ color: '#22c55e', fontSize: '0.85rem', marginTop: '1.5rem', fontWeight: 500 }}
          >
            The chef is preparing your anti-gravity experience...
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
  return (
    <footer style={{ padding: '4rem 8% 3rem', borderTop: '1px solid rgba(255,255,255,0.04)', pointerEvents: 'auto' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>
            <span style={{ color: '#f59e0b' }}>S</span>uto <span style={{ color: '#f59e0b' }}>C</span>afe
          </div>
          <p style={{ color: '#52525b', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: '300px' }}>
            The world's first anti-gravity fine dining restaurant. Defying physics, one dish at a time.
          </p>
        </div>

        {/* Hours */}
        <div>
          <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1.2rem' }}>Hours</h4>
          <div style={{ color: '#71717a', fontSize: '0.85rem', lineHeight: 2 }}>
            <div>Mon – Fri: 6PM – 11PM</div>
            <div>Saturday: 5PM – 12AM</div>
            <div>Sunday: Private Events</div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1.2rem' }}>Contact</h4>
          <div style={{ color: '#71717a', fontSize: '0.85rem', lineHeight: 2 }}>
            <div>+1 (555) 0-GRAVITY</div>
            <div>hello@sutocafe.com</div>
            <div>42 Levitation Lane, NY</div>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b', fontWeight: 600, marginBottom: '1.2rem' }}>Follow</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {['Instagram', 'Twitter/X', 'TikTok', 'YouTube'].map(social => (
              <a key={social} href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = '#f59e0b'}
                onMouseLeave={e => e.target.style.color = '#71717a'}
              >{social}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <span style={{ fontSize: '0.72rem', color: '#3f3f46' }}>© 2026 Suto Cafe. All rights reserved.</span>
        <span style={{ fontSize: '0.72rem', color: '#3f3f46' }}>Designed with anti-gravity technology ✦</span>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────────────
   MAIN OVERLAY — Assembling All Sections
───────────────────────────────────────────────────── */
export default function Overlay() {
  return (
    <div style={{ width: '100%', pointerEvents: 'none' }}>
      <Navbar />
      <HeroSection />
      <PhilosophySection />
      <MenuSection />
      <div style={{ height: '15vh' }} />
      <ChefSection />
      <div style={{ height: '10vh' }} />
      <GallerySection />
      <TestimonialsSection />
      <OrderSection />
      <Footer />
    </div>
  )
}
