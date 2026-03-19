import { Stethoscope, Scissors, ShoppingBag, Ambulance } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: "Consulta Veterinária",
    description: "Check-ups, vacinas e diagnósticos precisos com a Dra. Diana e equipe.",
    image: "https://images.unsplash.com/photo-1553688738-a278b9f063e0?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: Ambulance,
    title: "Emergência",
    description: "Prontidão para atender seu pet quando ele mais precisa de ajuda.",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: Scissors,
    title: "Banho e Tosa",
    description: "Estética especializada, tosa da raça e hidratação profunda.",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: ShoppingBag,
    title: "Pet Shop",
    description: "Rações premium, farmácia veterinária e acessórios exclusivos.",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Nossos Serviços
          </h2>
          <p className="mt-4 text-gray-600">
            Tudo o que seu pet precisa em um só lugar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group glass-panel rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center text-brand-primary mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
