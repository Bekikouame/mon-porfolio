import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>© {currentYear} Rebecca kouame.</span>
            <span className="hidden md:inline">Tous droits réservés.</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>Fait avec</span>
            <Heart className="w-4 h-4 text-[var(--electric-blue)] fill-[var(--electric-blue)]" />
            <span></span>
          </div>
          
          <div className="font-mono text-sm text-[var(--electric-blue)]">
            {'<dev/>'}
          </div>
        </div>
      </div>
    </footer>
  );
}
