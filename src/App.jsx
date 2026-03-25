import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Heart, ChevronDown, Camera, Star,
  Cat, Bird, Rabbit, Users, Sparkles
} from 'lucide-react'
import {
  FaHeart, FaPaw, FaDove, FaFeatherAlt
} from 'react-icons/fa'
import { GiRabbit, GiBirdHouse } from 'react-icons/gi'

// ========== DADOS DA FAMÍLIA ==========
// Edite aqui para personalizar cada membro!
const familyMembers = [
  {
    id: 'mae',
    label: 'Minha Mãe',
    name: 'Nome da Mamãe',
    description: 'Escreva aqui uma homenagem linda para sua mãe. Conte sobre como ela é especial, suas qualidades, memórias marcantes e o quanto você a ama.',
    quote: '"Uma frase especial sobre sua mãe"',
    photo: null, // Coloque o caminho: '/fotos/mae.jpg'
    color: 'var(--color-accent-mom)',
    icon: <Heart size={40} />,
    lucideIcon: <Heart />,
    reactIcon: <FaHeart />,
  },
  {
    id: 'irma',
    label: 'Minha Irmã',
    name: 'Carla Beatriz',
    description: 'Brava, irritada, sem paciência... Mas eu amo! Sempre se preocupando comigo — não só comigo, com a família inteira — e é muito gentil, principalmente se tratando de animais. Nunca vi uma menina tão inteligente como você. Te amo Carla, continue assim!',
    quote: '"No meio de tantos espinhos eu vejo o florescer de uma rosa"',
    photo: '/fotos/irma.jpg',
    color: 'var(--color-accent-sister)',
    icon: <Star size={40} />,
    lucideIcon: <Star />,
    reactIcon: <FaHeart />,
  },
  {
    id: 'cunhado',
    label: 'Meu Cunhado',
    name: 'Nome do Cunhado',
    description: 'Escreva aqui uma homenagem para seu cunhado. Fale sobre como ele se tornou parte da família, momentos legais juntos e a parceria.',
    quote: '"Uma frase especial sobre seu cunhado"',
    photo: null, // '/fotos/cunhado.jpg'
    color: 'var(--color-accent-brolaw)',
    icon: <Users size={40} />,
    lucideIcon: <Users />,
    reactIcon: <FaHeart />,
  },
  {
    id: 'eu',
    label: 'Eu',
    name: 'Ian',
    description: 'Escreva aqui sobre você mesmo! O que você gosta, seus sonhos, o que a família significa para você.',
    quote: '"Uma frase que te define"',
    photo: null, // '/fotos/eu.jpg'
    color: 'var(--color-accent-me)',
    icon: <Sparkles size={40} />,
    lucideIcon: <Sparkles />,
    reactIcon: <FaHeart />,
  },
  {
    id: 'ravena',
    label: 'Minha Gata',
    name: 'Ravena',
    description: 'Escreva aqui sobre a Ravena! A personalidade dela, as travessuras, como ela chegou na família e os momentos fofos.',
    quote: '"Miau! Uma frase sobre a Ravena"',
    photo: null, // '/fotos/ravena.jpg'
    color: 'var(--color-accent-ravena)',
    icon: <Cat size={40} />,
    lucideIcon: <Cat />,
    reactIcon: <FaPaw />,
  },
  {
    id: 'xaninho',
    label: 'Meu Gato',
    name: 'Xaninho',
    description: 'Escreva aqui sobre o Xaninho! As manias dele, os momentos engraçados, a personalidade única e como ele conquistou todo mundo.',
    quote: '"Miau! Uma frase sobre o Xaninho"',
    photo: null, // '/fotos/xaninho.jpg'
    color: 'var(--color-accent-xaninho)',
    icon: <Cat size={40} />,
    lucideIcon: <Cat />,
    reactIcon: <FaPaw />,
  },
]

// Dados dos coelhos - edite os nomes!
const rabbits = Array.from({ length: 13 }, (_, i) => ({
  id: `coelho-${i + 1}`,
  name: `Coelho ${i + 1}`,
  photo: null, // `/fotos/coelho-${i + 1}.jpg`
}))

// ========== COMPONENTES ==========

function FadeInSection({ children, delay = 0 }) {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function SlideInSection({ children, direction = 'left', delay = 0 }) {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const x = direction === 'left' ? -80 : 80

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function ScaleInSection({ children, delay = 0 }) {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function PhotoPlaceholder({ member, size = 'large' }) {
  if (size === 'mini') {
    return (
      <div className="mini-photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} />
        ) : (
          <Camera size={16} />
        )}
      </div>
    )
  }

  return (
    <motion.div
      className="photo-container"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {member.photo ? (
        <img src={member.photo} alt={member.name} />
      ) : (
        <>
          <div className="placeholder-icon">
            {member.icon || <Camera size={40} />}
          </div>
          <p className="placeholder-text">
            Adicione a foto em<br />
            <code>/public/fotos/</code>
          </p>
        </>
      )}
    </motion.div>
  )
}

function MemberSection({ member, index }) {
  const isReverse = index % 2 !== 0
  const animations = [FadeInSection, SlideInSection, ScaleInSection]
  const AnimComponent = animations[index % 3]
  const slideDir = isReverse ? 'right' : 'left'

  return (
    <section
      className="family-section"
      id={member.id}
      style={{ '--section-color': member.color }}
    >
      <div
        className="glow-dot"
        style={{
          background: member.color,
          top: '20%',
          [isReverse ? 'left' : 'right']: '10%',
        }}
      />

      <div className={`section-content ${isReverse ? 'reverse' : ''}`}>
        <SlideInSection direction={isReverse ? 'right' : 'left'}>
          <PhotoPlaceholder member={member} />
        </SlideInSection>

        <SlideInSection direction={isReverse ? 'left' : 'right'} delay={0.2}>
          <div className="text-content">
            <motion.span
              className="member-label"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {member.label}
            </motion.span>

            <h2 className="member-name">{member.name}</h2>

            <p className="member-description">{member.description}</p>

            {member.quote && (
              <motion.p
                className="member-quote"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                {member.quote}
              </motion.p>
            )}
          </div>
        </SlideInSection>
      </div>
    </section>
  )
}

function RabbitsSection() {
  return (
    <section
      className="family-section"
      id="coelhos"
      style={{ '--section-color': 'var(--color-accent-rabbits)' }}
    >
      <div
        className="glow-dot"
        style={{
          background: 'var(--color-accent-rabbits)',
          top: '30%',
          right: '15%',
        }}
      />

      <div className="section-wide">
        <FadeInSection>
          <div className="text-content">
            <span className="member-label">Nossos Coelhos</span>
            <h2 className="member-name" style={{ color: 'var(--color-accent-rabbits)' }}>
              13 Peludinhos
            </h2>
            <p className="member-description">
              Escreva aqui sobre seus 13 coelhos! A história de como chegaram, as personalidades de cada um, os momentos fofos e a bagunça que fazem.
            </p>
          </div>
        </FadeInSection>

        <div className="gallery-grid">
          {rabbits.map((rabbit, i) => (
            <ScaleInSection key={rabbit.id} delay={i * 0.05}>
              <motion.div
                className="mini-photo"
                whileHover={{ scale: 1.1, rotate: Math.random() * 6 - 3 }}
                style={{ borderColor: 'var(--color-accent-rabbits)' }}
              >
                {rabbit.photo ? (
                  <img src={rabbit.photo} alt={rabbit.name} />
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <GiRabbit size={20} style={{ opacity: 0.4 }} />
                    <br />
                    <span>{rabbit.name}</span>
                  </div>
                )}
              </motion.div>
            </ScaleInSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function BirdsSection() {
  return (
    <section
      className="family-section"
      id="passarinhos"
      style={{ '--section-color': 'var(--color-accent-birds)' }}
    >
      <div
        className="glow-dot"
        style={{
          background: 'var(--color-accent-birds)',
          top: '20%',
          left: '10%',
        }}
      />

      <div className="section-wide">
        <FadeInSection>
          <div className="text-content">
            <span className="member-label">Nossos Passarinhos</span>
            <h2 className="member-name" style={{ color: 'var(--color-accent-birds)' }}>
              Os Cantores da Casa
            </h2>
            <p className="member-description">
              Escreva aqui sobre seus passarinhos! Os cantos, as cores, a alegria que trazem para a casa. Cada um com sua personalidade especial.
            </p>
            <motion.p
              className="member-quote"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              "Uma frase sobre os passarinhos"
            </motion.p>
          </div>
        </FadeInSection>

        <SlideInSection direction="left" delay={0.3}>
          <div className="photo-container" style={{
            aspectRatio: '16/9',
            borderColor: 'var(--color-accent-birds)',
          }}>
            <GiBirdHouse size={50} style={{ opacity: 0.4 }} />
            <p className="placeholder-text">
              Adicione uma foto dos passarinhos em<br />
              <code>/public/fotos/passarinhos.jpg</code>
            </p>
          </div>
        </SlideInSection>
      </div>
    </section>
  )
}

function DemoBar() {
  const packages = [
    { name: 'framer-motion', color: '#f43f5e', desc: 'Animações' },
    { name: 'lucide-react', color: '#f97316', desc: 'Ícones limpos' },
    { name: 'react-icons', color: '#8b5cf6', desc: 'Mais ícones' },
    { name: 'react-intersection-observer', color: '#06b6d4', desc: 'Scroll reveal' },
    { name: '@emotion', color: '#d946ef', desc: 'CSS-in-JS' },
    { name: 'swiper', color: '#22c55e', desc: 'Carrossel' },
  ]

  return (
    <div className="demo-bar">
      <span>Pacotes instalados:</span>
      {packages.map((pkg) => (
        <div key={pkg.name} className="demo-badge">
          <span className="dot" style={{ background: pkg.color }} />
          {pkg.name}
          <span style={{ opacity: 0.5 }}>({pkg.desc})</span>
        </div>
      ))}
    </div>
  )
}

function FloatingNav() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'mae', label: 'Mãe' },
    { id: 'irma', label: 'Irmã' },
    { id: 'cunhado', label: 'Cunhado' },
    { id: 'eu', label: 'Ian' },
    { id: 'ravena', label: 'Ravena' },
    { id: 'xaninho', label: 'Xaninho' },
    { id: 'coelhos', label: 'Coelhos' },
    { id: 'passarinhos', label: 'Pássaros' },
  ]

  return (
    <nav className={`nav-floating ${visible ? '' : 'hidden'}`}>
      {navItems.map((item) => (
        <a key={item.id} href={`#${item.id}`}>
          {item.label}
        </a>
      ))}
    </nav>
  )
}

// ========== APP ==========
export default function App() {
  return (
    <>
      <FloatingNav />

      {/* HERO */}
      <header className="hero">
        <FadeInSection>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            style={{ marginBottom: '1rem' }}
          >
            <Heart size={48} color="var(--color-primary)" fill="var(--color-primary)" />
          </motion.div>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <h1>Nossa Família</h1>
        </FadeInSection>

        <FadeInSection delay={0.4}>
          <p className="subtitle">Uma homenagem a quem mais amo</p>
        </FadeInSection>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span>Role para baixo</span>
          <ChevronDown size={20} />
        </motion.div>
      </header>

      {/* MEMBER SECTIONS */}
      {familyMembers.map((member, index) => (
        <MemberSection key={member.id} member={member} index={index} />
      ))}

      {/* RABBITS */}
      <RabbitsSection />

      {/* BIRDS */}
      <BirdsSection />

      {/* FOOTER */}
      <footer className="footer">
        <FadeInSection>
          <p>Feito com amor para a melhor família do mundo</p>
          <span className="footer-sub">
            <Heart size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> 2026
          </span>
        </FadeInSection>
      </footer>

      {/* DEMO BAR */}
      <DemoBar />
    </>
  )
}
