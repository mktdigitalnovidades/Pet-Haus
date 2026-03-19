import { MapPin, Clock, Phone } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Venha nos visitar
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Endereço</h4>
                  <p className="text-gray-600">
                    R. São Salvador, 351<br />
                    Jardim Belo Horizonte, Campinas - SP<br />
                    13076-540
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Horário de Funcionamento</h4>
                  <p className="text-gray-600">
                    Segunda a Sexta: 08:00 - 17:30<br />
                    Sábado: 08:00 - 12:00
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Contato</h4>
                  <p className="text-gray-600">
                    (19) 99907-0103
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] glass-panel p-2 rounded-2xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.567890123456!2d-47.0536!3d-22.8886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8c60000000001%3A0x0000000000000000!2sR.%20S%C3%A3o%20Salvador%2C%20351%20-%20Jardim%20Belo%20Horizonte%2C%20Campinas%20-%20SP%2C%2013076-540!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '1rem' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de Localização Pet Haus"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
