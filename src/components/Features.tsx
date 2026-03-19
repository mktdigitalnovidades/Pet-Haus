import { motion } from 'motion/react';
import { ShieldCheck, Heart, Stethoscope, Sparkles } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: "Segurança Total",
    description: "Protocolos rigorosos de higiene e segurança para seu pet."
  },
  {
    icon: Stethoscope,
    title: "Olhar Clínico",
    description: "Acompanhamento veterinário mesmo durante o banho e tosa."
  },
  {
    icon: Heart,
    title: "Atendimento Humanizado",
    description: "Tratamos cada animal como se fosse da nossa família."
  },
  {
    icon: Sparkles,
    title: "Estética de Alto Padrão",
    description: "Produtos premium e técnicas especializadas por raça."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-primary font-semibold tracking-wider uppercase text-sm">Diferenciais</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Método Cuidado 360º Pet Haus
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Integramos clínica veterinária e estética para garantir que seu pet esteja não apenas bonito, mas saudável e feliz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:translate-y-[-5px] transition-transform duration-300"
            >
              <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-primary mb-6">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
