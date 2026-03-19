import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function Problem() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 md:p-12 lg:p-16 bg-gradient-to-br from-white to-gray-50">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-orange-600 font-semibold mb-4 bg-orange-100 px-4 py-1 rounded-full text-sm">
                <AlertTriangle size={16} />
                <span>O problema comum</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                O medo de deixar seu pet em mãos erradas
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Sabemos da angústia que é entregar quem você mais ama para estranhos. Diagnósticos imprecisos, banhos traumáticos ou falta de transparência são medos reais de todo tutor.
              </p>
              <p className="text-lg text-gray-600">
                Muitos lugares focam apenas na estética ou apenas na doença. <span className="font-bold text-brand-primary">Falta um olhar integrativo.</span>
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-primary">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Transparência Total</h4>
                  <p className="text-gray-600 text-sm mt-1">Você sabe exatamente o que acontece com seu pet, do banho à consulta.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-primary">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Equipe Especializada</h4>
                  <p className="text-gray-600 text-sm mt-1">Profissionais treinados para lidar com diferentes temperamentos e raças.</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-primary">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Ambiente Seguro</h4>
                  <p className="text-gray-600 text-sm mt-1">Instalações monitoradas e preparadas para evitar fugas e acidentes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
