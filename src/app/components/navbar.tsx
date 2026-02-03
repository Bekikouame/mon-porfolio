import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'apropos', label: 'À propos' },
    { id: 'projets', label: 'Projets' },
    { id: 'competences', label: 'Compétences' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-[#2a2a2a]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('accueil')}
            className="text-xl font-mono text-[var(--electric-blue)] hover:opacity-80 transition-opacity"
          >
            {'<IDS/>'}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-300 hover:text-[var(--electric-blue)] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <a
              href="/Full stack becca.pdf"
              download
              className="flex items-center gap-2 px-4 py-2 bg-[var(--electric-blue)] text-black rounded-lg hover:bg-[var(--electric-blue)]/90 transition-all"
            >
              <Download className="w-4 h-4" />
              CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[#2a2a2a] pt-4">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-gray-300 hover:text-[var(--electric-blue)] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="/cv.pdf"
                download
                className="flex items-center gap-2 px-4 py-2 bg-[var(--electric-blue)] text-black rounded-lg hover:bg-[var(--electric-blue)]/90 transition-all w-fit"
              >
                <Download className="w-4 h-4" />
                Télécharger CV
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
