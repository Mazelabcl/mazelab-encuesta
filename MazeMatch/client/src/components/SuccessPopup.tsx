import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  mazeLab: string;
  stepNumber: number;
}

// Inspirational messages for MazeLab
const mazeLabMessages = [
  "Combinamos creatividad, tecnología e innovación para generar impacto en las marcas",
  "¿Sabías que somos expertos en experiencias que cautivan?",
  "Atrae a tus clientes potenciales con soluciones personalizadas",
  "Si no existe, lo crearemos.",
  "Tenemos más de 12 años de experiencia",
  "Nos encanta lo que hacemos y estamos aquí para ayudarte a destacar",
  "Te ayudamos a cautivar y sorprende a tu público",
  "Engagements que sorprenden",
  "Hacemos que las marcas destaquen",
  "Tomamos tu visión y la convertimos en conceptos increíbles",
  "Soluciones impulsadas por IA y juegos interactivos",
  "Transformamos ideas en experiencias",
  "Lo que imagines, lo haremos realidad"
];

// Confetti particle component
const ConfettiParticle = ({ delay, duration }: { delay: number; duration: number }) => {
  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const size = Math.random() * 8 + 4;
  
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        left: `${Math.random() * 100}%`,
        top: '-10px',
      }}
      initial={{ y: 0, opacity: 1, rotate: 0 }}
      animate={{
        y: window.innerHeight + 50,
        opacity: 0,
        rotate: 360,
        x: [-20, 20, -20, 20, 0]
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: "linear"
      }}
    />
  );
};

export default function SuccessPopup({ isOpen, onClose, message, stepNumber }: SuccessPopupProps) {
  const [confettiVisible, setConfettiVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfettiVisible(true);
      // Hide confetti after 3 seconds
      const timer = setTimeout(() => {
        setConfettiVisible(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const randomMazeLabMessage = mazeLabMessages[Math.floor(Math.random() * mazeLabMessages.length)];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Confetti particles */}
          {confettiVisible && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {Array.from({ length: 50 }).map((_, i) => (
                <ConfettiParticle
                  key={i}
                  delay={Math.random() * 3}
                  duration={2 + Math.random() * 2}
                />
              ))}
            </div>
          )}
          
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Popup */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
              {/* Success icon with animation */}
              <motion.div
                className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 1,
                  repeat: 2
                }}
              >
                <i className="fas fa-check text-2xl text-green-600"></i>
              </motion.div>

              {/* Success message */}
              <motion.h2
                className="text-xl font-display font-bold text-slate-900 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                ¡Excelente!
              </motion.h2>

              <motion.p
                className="text-slate-600 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {message}
              </motion.p>

              {/* MazeLab inspirational message */}
              <motion.div
                className="bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl p-4 mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-center mb-2">
                  <div className="w-8 h-4 bg-black rounded flex items-center justify-center mr-2">
                    <span className="text-white text-xs font-bold">MAZE</span>
                  </div>
                  <span className="text-indigo-600 font-bold text-xs">LAB</span>
                </div>
                <p className="text-sm text-slate-700 font-medium italic">
                  "{randomMazeLabMessage}"
                </p>
              </motion.div>

              {/* Continue button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  onClick={onClose}
                  className="w-full bg-black hover:bg-slate-800 text-white font-semibold py-3 px-8 rounded-lg"
                  data-testid="button-continue-popup"
                >
                  <span className="flex items-center justify-center">
                    Continuar
                    <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}