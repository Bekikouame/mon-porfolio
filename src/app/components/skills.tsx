import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const skillCategories = [
    {
      title: 'Frontend',
      color: 'var(--electric-blue)',
      skills: [
        { name: 'React / Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 60 },
        { name: 'Vue.js', level: 75 },
        { name: 'HTML5 / CSS3', level: 95 },
      ],
    },
    {
      title: 'Backend',
      color: '#10b981',
      skills: [
        { name: 'Node.js / Express/nestjs', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'REST API / GraphQL', level: 60 },
        { name: 'Python / Django', level: 70 },
      ],
    },
    {
      title: 'Outils & DevOps',
      color: '#f59e0b',
      skills: [
        { name: 'Git / GitHub', level: 95 },
        { name: 'Docker', level: 80 },
        { name: 'AWS / Vercel', level: 75 },
        { name: 'CI/CD', level: 80 },
        { name: 'Jest / Testing', level: 85 },
      ],
    },
  ];

  return (
    <section id="competences" className="py-20 bg-[#0f0f0f]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-center">
            Compétences <span className="text-[var(--electric-blue)]">techniques</span>
          </h2>
          <div className="w-20 h-1 bg-[var(--electric-blue)] mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: 0.2 + categoryIndex * 0.1 }}
              className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8"
            >
              <h3
                className="text-2xl mb-6 flex items-center gap-3"
                style={{ color: category.color }}
              >
                <div
                  className="w-2 h-8 rounded-full"
                  style={{ backgroundColor: category.color }}
                ></div>
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="font-mono text-sm text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 1,
                          delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: 'easeOut',
                        }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: category.color }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <h4 className="text-xl mb-6 text-gray-400">Également familier avec</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Redux',
              'Socket.io',
              'Redis',
              'Prisma',
              'Webpack',
              'Vite',
              
              'Figma',
              'Jira',
              'Stripe',
              'Firebase',
              'Supabase',
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                className="px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-gray-400 hover:border-[var(--electric-blue)] hover:text-white transition-all"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
