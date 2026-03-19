import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingCTA() {
  return (
    <motion.a
      href="https://wa.me/5519999070103"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors flex items-center justify-center hover:scale-110 active:scale-95"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={28} fill="white" />
    </motion.a>
  );
}
