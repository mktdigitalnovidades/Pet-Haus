import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Isabela Beato",
    role: "Tutora de Yorkie",
    content: "Eu conheci a Pet Haus há alguns anos quando minha cachorrinha teve uma reação alérgica pós vacina, a Dra. Diana foi maravilhosa, muito competente e atenciosa, ajudou minha cachorrinha na emergência e estava sempre disponível por telefone para me ajudar com minhas dúvidas e ansiedade. O Petshop também é ótimo!! Melhor tosa que ela já fez é lá, fica muito linda, ela é uma Yorkie e ninguém sabe cortar o rostinho dela tão bem quanto lá!! Nos mudamos do Brasil e sempre que viemos de férias levamos nossa cachorrinha lá para consulta com a Dra. Diana e para banho e tosa. Atendimento é sempre impecável, todos os funcionários são atenciosos e educados!! Recomendo muito!!!",
    image: "https://lh3.googleusercontent.com/geougc-cs/ABOP9pvEvY5Qa0n0BOc2A6eUZFTJb23UJY6pJdK5MdHPYtypFHieoGhN1vTbNJIgsLJrgb9MzlOMcIBHx-V8tYGbCb_S-Af6RP0nA-VmFGS5xhDRaS-XoUz59Gb07kZAtvDIQtssw4En5GNjUA_Z=w720-h540-p"
  },
  {
    name: "Silvana Faria",
    role: "Cliente Fiel",
    content: "A Pet Haus é a melhor pet de Campinas. A veterinária Diana é incrível❤️❤️, ótima profissional, competente, atenciosa, carinhosa e sempre pronta a atender. Maicon, o gerente, sempre nos recepcionando com sorriso, alegria e sempre atento a todos os detalhes ❤️❤️ A equipe de banho e tosa, excelentes profissionais, todos cuidadosos, Tais e Marcos…obrigada por tratarem tão bem e deixarem nossas meninas lindas e cheirosas ❤️❤️ Parabéns a equipe Pet Haus Vocês são os melhores",
    image: "https://lh3.googleusercontent.com/geougc-cs/ABOP9ptavJ503vZ3Hq1WrdlusnfpebNjcOy0DSIJ1Y5uWuvS-UHsIl4OD6gVsg6g8iVSw74GjB9eGTxjV-DygbHS4sUVGcFGHf0wzOqdYr9DdZdF_gKrgjb1l_99-ztLwD1c5wenDOWqgi44uNnN=w360-h540-p"
  },
  {
    name: "Letícia Araújo",
    role: "Cliente há 5 anos",
    content: "a minha filhinha fui cuidada, orientada e lavada na sua vida adulta e velhice e foi no melhor lugar possivel. pet haus realmente trata nossos bichinhos como se fossem deles 🩵 …",
    image: "https://lh3.googleusercontent.com/geougc-cs/ABOP9psuaz0woZXDf9kLnqsp1Ee_BLcoqk3ankh2DiRwbEmewMQanH6BVb8cJXIVQzdM_wMF7PoGYDp8aKrDjn6ydsI6f3nf1gy7plo07IgEM8Bwb-9M_P3mkbp3HFx8U1xAUZns0rJTBT1mojqe=w450-h338-p"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-brand-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Quem conhece, confia
          </h2>
          <p className="mt-4 text-gray-600">
            Histórias reais de quem vive a experiência Pet Haus.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-panel p-8 rounded-2xl relative flex flex-col"
            >
              <Quote className="absolute top-6 right-6 text-brand-primary/20 w-10 h-10" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={t.image} 
                  alt={`Foto de ${t.name}`} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>

              <div className="flex text-yellow-400 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 italic leading-relaxed text-sm flex-grow">
                "{t.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
