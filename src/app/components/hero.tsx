import { motion } from 'motion/react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import { TerminalText } from './terminal-text';
import { ImageWithFallback } from './../components/figma/ImageWithFallback';



export function Hero() {
  const scrollToNext = () => {
    const apropos = document.getElementById('apropos');
    if (apropos) {
      apropos.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--electric-blue)] opacity-10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 opacity-10 blur-3xl rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6">
                Bonjour, je suis{' '}
                <span className="text-[var(--electric-blue)]">Rebecca Kouame</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-3xl text-gray-400 mb-8 h-16 flex items-center"
            >
              <TerminalText
                texts={[
                  'Développeur Fullstack',
                  'Créateur d\'expériences web',
                  'Passionné de code',
                  'Architecte logiciel',
                  'Solution digitale',
                  'IDS',
                ]}
                typingSpeed={100}
                deletingSpeed={50}
                pauseDuration={2000}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base md:text-lg text-gray-400 mb-8 leading-relaxed"
            >
              Je conçois et développe des applications web mobile modernes et performantes.
              Spécialisé dans les technologies React-native,python,nextjs,nestjs... .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-[var(--electric-blue)] text-black rounded-lg hover:bg-[var(--electric-blue)]/90 transition-all"
              >
                Me Contacter
              </a>
              <a
                href="#projets"
                className="px-8 py-4 bg-transparent border border-[#2a2a2a] text-white rounded-lg hover:border-[var(--electric-blue)] transition-all"
              >
                Voir mes projets
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center gap-6"
            >
              <a
                href="https://www.linkedin.com/in/rebecca-kouame-78b8632a1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[var(--electric-blue)] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/Bekikouame"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[var(--electric-blue)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="beccakouame17@gmail.com"
                className="text-gray-400 hover:text-[var(--electric-blue)] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </div>

          {/* Right Side - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--electric-blue)] opacity-20 blur-3xl rounded-full"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden border-4 border-[var(--electric-blue)] shadow-2xl shadow-[var(--electric-blue)]/30">
                <ImageWithFallback
                  src="/images/maphoto.jpeg"
                  alt="becca kouame"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border-4 border-[var(--electric-blue)] rounded-lg opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-4 border-purple-600 rounded-lg opacity-50"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 1 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-[var(--electric-blue)] transition-colors"
        aria-label="Défiler vers le bas"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}