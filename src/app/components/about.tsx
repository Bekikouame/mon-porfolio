import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Code, Rocket, Users, Award } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Code propre',
      description: 'Passionné par les bonnes pratiques et l\'architecture logicielle',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Innovation',
      description: 'Toujours à l\'affût des dernières technologies et tendances',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Collaboration',
      description: 'Excellent travail d\'équipe et communication claire',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Qualité',
      description: 'Engagement pour des solutions robustes et performantes',
    },
  ];

  return (
    <section id="apropos" className="py-20 bg-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-center">
            À propos de <span className="text-[var(--electric-blue)]">moi</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--electric-blue)] mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--electric-blue)] opacity-20 blur-3xl rounded-full"></div>
              <div className="relative bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
                <h3 className="text-2xl mb-4 text-[var(--electric-blue)]">Mon parcours</h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Développeur fullstack avec <strong className="text-white">3 années d'expérience</strong>, 
                  je me spécialise dans la création d'applications web  mobile modernes et scalables.
                </p>
                <p className="text-gray-400 leading-relaxed mb-4">
                  Diplômé d'une école d'ingénieur en informatique, j'ai travaillé sur des projets 
                  variés allant des startups , fintech aux grandes entreprises, me permettant de développer 
                  une expertise complète du développement web.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Ma passion ? Transformer des idées complexes en solutions élégantes et intuitives, 
                  tout en maintenant un code propre et maintenable.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="grid grid-cols-1 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[var(--electric-blue)] transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-[var(--electric-blue)] group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '3', label: 'Années d\'expérience' },
            { value: '10+', label: 'Projets réalisés' },
            { value: '15+', label: 'Clients satisfaits' },
            { value: '100%', label: 'Engagement' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 text-center"
            >
              <div className="text-3xl md:text-4xl font-mono text-[var(--electric-blue)] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
