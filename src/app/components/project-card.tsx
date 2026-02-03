import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  className = '',
}: ProjectCardProps) {
  return (
    <div
      className={`group bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 hover:border-[var(--electric-blue)] transition-all duration-300 hover:shadow-lg hover:shadow-[var(--electric-blue)]/20 ${className}`}
    >
      <h3 className="text-xl mb-3 text-white">{title}</h3>
      <p className="text-gray-400 mb-4 leading-relaxed">{description}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-md text-sm font-mono text-[var(--electric-blue)]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-sm text-white hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-all"
        >
          <Github className="w-4 h-4" />
          Code
        </a>
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--electric-blue)] rounded-lg text-sm text-black hover:bg-[var(--electric-blue)]/90 transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          Live Demo
        </a>
      </div>
    </div>
  );
}
