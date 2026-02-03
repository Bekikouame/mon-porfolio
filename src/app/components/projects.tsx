import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './../components/figma/ImageWithFallback';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string[];
  githubUrl: string;
  liveUrl: string;
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedFilter, setSelectedFilter] = useState('Tous');

  const projects: Project[] = [
    {
      id: 1,
      title: 'Dashboard Analytics',
      description: 'Tableau de bord complet pour l\'analyse de données en temps réel avec visualisations interactives et exports personnalisés.',
      image: 'https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzcwMDIxNTU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['React', 'TypeScript', 'D3.js', 'Node.js', 'PostgreSQL'],
      category: ['Frontend', 'Backend'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 2,
      title: 'Application Mobile E-Learning',
      description: 'Plateforme d\'apprentissage mobile avec cours interactifs, quiz et suivi de progression.',
      image: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzcwMDMwMzcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['React Native', 'Firebase', 'Redux', 'Node.js'],
      category: ['Mobile', 'Backend'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 3,
      title: 'Plateforme E-Commerce',
      description: 'Boutique en ligne complète avec gestion de stock, paiements sécurisés et interface admin avancée.',
      image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc3MDExMjQ0OHww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL'],
      category: ['Frontend', 'Backend', 'Fullstack'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 4,
      title: 'Gestionnaire de Tâches',
      description: 'Outil de gestion de projet collaboratif avec tableaux Kanban, calendrier et notifications en temps réel.',
      image: 'https://images.unsplash.com/photo-1759215524443-2bd761173bbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXNrJTIwbWFuYWdlbWVudCUyMHNvZnR3YXJlfGVufDF8fHx8MTc3MDExMjQ0OHww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['React', 'Socket.io', 'MongoDB', 'Express'],
      category: ['Frontend', 'Backend', 'Fullstack'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 5,
      title: 'Système d\'Analytics',
      description: 'Solution d\'analyse de données avec machine learning pour prédictions et insights avancés.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDA3OTgxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['Python', 'Django', 'React', 'TensorFlow', 'PostgreSQL'],
      category: ['Backend', 'Fullstack'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
    {
      id: 6,
      title: 'Réseau Social',
      description: 'Plateforme sociale avec profils, flux d\'actualités, messagerie instantanée et partage de contenu.',
      image: 'https://images.unsplash.com/photo-1683721003111-070bcc053d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHBsYXRmb3JtfGVufDF8fHx8MTc3MDExMjQ0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Redis'],
      category: ['Frontend', 'Backend', 'Fullstack'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
    },
  ];

  const filters = [
    'Tous',
    'Frontend',
    'Backend',
    'Fullstack',
    'Mobile',
  ];

  const filteredProjects =
    selectedFilter === 'Tous'
      ? projects
      : projects.filter((project) => project.category.includes(selectedFilter));

  return (
    <section id="projets" className="py-20 bg-[#0a0a0a]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-center">
            Mes <span className="text-[var(--electric-blue)]">projets</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--electric-blue)] mx-auto mb-4"></div>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Une sélection de projets sur lesquels j'ai travaillé, démontrant mes compétences 
            en développement fullstack et ma capacité à livrer des solutions de qualité.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-2 rounded-lg transition-all ${
                selectedFilter === filter
                  ? 'bg-[var(--electric-blue)] text-black'
                  : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 hover:border-[var(--electric-blue)] hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="group bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[var(--electric-blue)] transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent opacity-60"></div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-xs font-mono text-[var(--electric-blue)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-sm hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-all flex-1 justify-center"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--electric-blue)] text-black rounded-lg hover:bg-[var(--electric-blue)]/90 transition-all flex-1 justify-center"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            Aucun projet trouvé pour cette catégorie.
          </div>
        )}
      </div>
    </section>
  );
}
