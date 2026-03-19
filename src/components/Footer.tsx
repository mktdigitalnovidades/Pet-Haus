import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                PH
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-gray-800">
                Pet Haus
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Cuidado veterinário e estética animal com amor, técnica e transparência em Campinas.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Links Rápidos</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#services" className="hover:text-brand-primary transition-colors">Serviços</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">Sobre Nós</a></li>
              <li><a href="#testimonials" className="hover:text-brand-primary transition-colors">Depoimentos</a></li>
              <li><a href="#location" className="hover:text-brand-primary transition-colors">Localização</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Pet Haus. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
