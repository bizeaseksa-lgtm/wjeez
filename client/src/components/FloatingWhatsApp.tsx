import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Phone, Mail, MessageSquare } from 'lucide-react';
import { useState } from 'react';

/**
 * FloatingWhatsApp Component
 * Floating button with WhatsApp and other contact options
 * Features:
 * - Smooth animations and transitions
 * - Multiple contact methods
 * - Responsive design
 * - Pulse animation to draw attention
 */

interface ContactOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  action: () => void;
}

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  // Contact options
  const contactOptions: ContactOption[] = [
    {
      id: 'whatsapp',
      label: 'واتساب',
      icon: <MessageCircle className="w-6 h-6" />,
      color: 'bg-green-500 hover:bg-green-600',
      action: () => {
        const phoneNumber = '966501234567'; // Replace with actual number
        const message = 'السلام عليكم، أود الاستفسار عن خدماتكم';
        window.open(
          `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
          '_blank'
        );
      },
    },
    {
      id: 'phone',
      label: 'اتصل',
      icon: <Phone className="w-6 h-6" />,
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => {
        window.location.href = 'tel:+966501234567'; // Replace with actual number
      },
    },
    {
      id: 'email',
      label: 'بريد إلكتروني',
      icon: <Mail className="w-6 h-6" />,
      color: 'bg-purple-500 hover:bg-purple-600',
      action: () => {
        window.location.href = 'mailto:info@dpower.sa'; // Replace with actual email
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0,
      y: 20,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Contact Options Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute bottom-20 left-0 flex flex-col gap-3 mb-4"
          >
            {/* Labels and buttons */}
            {contactOptions.map((option, index) => (
              <motion.div
                key={option.id}
                variants={itemVariants}
                className="flex items-center gap-3"
              >
                {/* Label */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="bg-white rounded-lg px-3 py-2 shadow-lg whitespace-nowrap text-sm font-semibold text-gray-800"
                >
                  {option.label}
                </motion.div>

                {/* Button */}
                <motion.button
                  onClick={() => {
                    option.action();
                    setIsOpen(false);
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 ${option.color}`}
                  title={option.label}
                >
                  {option.icon}
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          scale: isOpen ? 1 : [1, 1.05, 1],
        }}
        transition={{
          scale: isOpen
            ? { duration: 0.2 }
            : { duration: 2, repeat: Infinity, repeatDelay: 3 },
        }}
        className="relative w-16 h-16 bg-gradient-to-br from-[#1B5E20] to-[#0D3B16] rounded-full flex items-center justify-center text-white shadow-2xl hover:shadow-3xl transition-all duration-300 group"
      >
        {/* Pulse ring */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
          className="absolute inset-0 rounded-full border-2 border-[#1B5E20]"
        />

        {/* Icon animation */}
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-8 h-8" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hover glow */}
        <div className="absolute inset-0 rounded-full bg-[#C9A961] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ delay: 0.5 }}
            className="absolute bottom-20 left-0 bg-white rounded-lg px-3 py-2 shadow-lg text-sm font-semibold text-gray-800 whitespace-nowrap"
          >
            تواصل معنا
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
