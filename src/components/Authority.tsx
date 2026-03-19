import { Check } from 'lucide-react';

export default function Authority() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 lg:p-12 bg-gradient-to-br from-[#9C6D63] to-[#8A5A50] text-white overflow-hidden relative shadow-2xl">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white drop-shadow-md">
                Conheça a Dra. Diana
              </h2>
              <p className="text-white text-lg mb-8 leading-relaxed font-medium drop-shadow-sm">
                Com anos de experiência e um coração apaixonado pelos animais, a Dra. Diana lidera a equipe Pet Haus com competência técnica e, acima de tudo, empatia.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-lg backdrop-blur-sm">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="text-white font-semibold drop-shadow-sm">Especialista em Clínica Médica de Pequenos Animais</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-lg backdrop-blur-sm">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="text-white font-semibold drop-shadow-sm">Foco em Medicina Preventiva</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-lg backdrop-blur-sm">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="text-white font-semibold drop-shadow-sm">Atendimento humanizado e acolhedor</span>
                </li>
              </ul>

              <a 
                href="https://wa.me/5519999070103" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-white text-[#9C6D63] font-bold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
              >
                Falar com a equipe
              </a>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/geougc/AF1QipPNDtztwC_gs9KIkr5eJBGlLBxTJfcFgCuFW8d6=h400-no" 
                  alt="Dra. Diana Veterinária" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
