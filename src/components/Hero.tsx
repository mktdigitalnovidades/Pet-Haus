import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-brand-secondary/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm mb-6">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-medium text-gray-600">Referência em Campinas</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-[1.1] mb-6">
              O cuidado que seu pet merece, com a <span className="text-brand-primary">confiança</span> de quem entende de amor.
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              Clínica veterinária completa e estética animal de alto padrão. A segurança da Dra. Diana e o carinho que seu melhor amigo precisa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5519999070103" 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-button px-8 py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 group"
              >
                Agendar Consulta
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services" 
                className="px-8 py-4 rounded-xl bg-white/50 border border-white/60 text-gray-700 font-semibold text-lg hover:bg-white/80 transition-all flex items-center justify-center"
              >
                Conhecer Serviços
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/pet${i}/100/100`} 
                    alt="Cliente feliz" 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-gray-900">Mais de 2.000 pets atendidos</p>
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass-panel p-4 rounded-[2rem] rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://lh3.googleusercontent.com/geougc/AF1QipPNDtztwC_gs9KIkr5eJBGlLBxTJfcFgCuFW8d6=h400-no" 
                alt="Dra. Diana examinando um pet com carinho" 
                className="w-full h-[500px] object-cover rounded-[1.5rem]"
              />
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 glass-panel p-4 rounded-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Método Cuidado 360º</p>
                  <p className="text-sm text-gray-500">Saúde e Estética integrados</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
