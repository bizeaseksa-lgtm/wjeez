import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, User, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

/**
 * Contact Form Validation Schema
 * Validates: name, email, phone, subject, message
 */
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'الاسم يجب أن يكون على الأقل حرفين')
    .max(50, 'الاسم يجب أن لا يتجاوز 50 حرف'),
  email: z
    .string()
    .email('البريد الإلكتروني غير صحيح')
    .min(5, 'البريد الإلكتروني قصير جداً'),
  phone: z
    .string()
    .regex(/^[0-9+\-\s()]+$/, 'رقم الهاتف غير صحيح')
    .min(7, 'رقم الهاتف قصير جداً'),
  subject: z
    .string()
    .min(3, 'الموضوع يجب أن يكون على الأقل 3 أحرف')
    .max(100, 'الموضوع يجب أن لا يتجاوز 100 حرف'),
  message: z
    .string()
    .min(10, 'الرسالة يجب أن تكون على الأقل 10 أحرف')
    .max(1000, 'الرسالة يجب أن لا تتجاوز 1000 حرف'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

interface ContactFormProps {
  onSuccess?: () => void;
}

/**
 * ContactForm Component
 * Interactive contact form with validation and animations
 * Features:
 * - Real-time validation with Zod
 * - Smooth animations using Framer Motion
 * - Success and error messages
 * - Responsive design
 */
export function ContactForm({ onSuccess }: ContactFormProps) {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange',
  });

  const formValues = watch();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would normally send the data to your backend
      console.log('Form submitted:', data);

      setSubmitSuccess(true);
      reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);

      onSuccess?.();
    } catch (error) {
      setSubmitError('حدث خطأ أثناء إرسال النموذج. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputFields = [
    {
      name: 'name' as const,
      label: 'الاسم الكامل',
      placeholder: 'أدخل اسمك',
      icon: User,
      type: 'text',
    },
    {
      name: 'email' as const,
      label: 'البريد الإلكتروني',
      placeholder: 'your@email.com',
      icon: Mail,
      type: 'email',
    },
    {
      name: 'phone' as const,
      label: 'رقم الهاتف',
      placeholder: '+966 50 123 4567',
      icon: Phone,
      type: 'tel',
    },
    {
      name: 'subject' as const,
      label: 'الموضوع',
      placeholder: 'ما الذي تود الاستفسار عنه؟',
      icon: MessageSquare,
      type: 'text',
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        {/* Success Message */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center gap-3"
            >
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-green-900">تم إرسال الرسالة بنجاح!</p>
                <p className="text-sm text-green-700">سنتواصل معك قريباً جداً</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-center gap-3"
            >
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-red-900">خطأ في الإرسال</p>
                <p className="text-sm text-red-700">{submitError}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Fields Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {inputFields.map((field, index) => {
            const Icon = field.icon;
            const error = errors[field.name];
            const hasValue = formValues[field.name];

            return (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <label className="block text-sm font-semibold text-[#1B5E20] mb-2">
                  {field.label}
                </label>

                <div className="relative">
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#C9A961] pointer-events-none">
                    <Icon className="w-5 h-5" />
                  </div>

                  <motion.input
                    {...register(field.name)}
                    type={field.type}
                    placeholder={field.placeholder}
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: '0 0 0 3px rgba(27, 94, 32, 0.1)',
                    }}
                    transition={{ duration: 0.2 }}
                    className={`w-full pr-12 pl-4 py-3 rounded-lg border-2 transition-all duration-300 font-lato ${
                      error
                        ? 'border-red-400 bg-red-50 focus:border-red-500 focus:outline-none'
                        : hasValue
                          ? 'border-[#C9A961] bg-white focus:border-[#1B5E20] focus:outline-none'
                          : 'border-[#E8D5C4] bg-white focus:border-[#1B5E20] focus:outline-none'
                    }`}
                  />
                </div>

                {/* Error Message */}
                <AnimatePresence>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-red-600 text-sm mt-2 flex items-center gap-1"
                    >
                      <span className="text-red-500">●</span>
                      {error.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Message Textarea */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative"
        >
          <label className="block text-sm font-semibold text-[#1B5E20] mb-2">
            الرسالة
          </label>

          <div className="relative">
            <div className="absolute right-4 top-4 text-[#C9A961] pointer-events-none">
              <MessageSquare className="w-5 h-5" />
            </div>

            <motion.textarea
              {...register('message')}
              placeholder="اكتب رسالتك هنا..."
              rows={5}
              whileFocus={{
                scale: 1.02,
                boxShadow: '0 0 0 3px rgba(27, 94, 32, 0.1)',
              }}
              transition={{ duration: 0.2 }}
              className={`w-full pr-12 pl-4 py-3 rounded-lg border-2 transition-all duration-300 font-lato resize-none ${
                errors.message
                  ? 'border-red-400 bg-red-50 focus:border-red-500 focus:outline-none'
                  : formValues.message
                    ? 'border-[#C9A961] bg-white focus:border-[#1B5E20] focus:outline-none'
                    : 'border-[#E8D5C4] bg-white focus:border-[#1B5E20] focus:outline-none'
              }`}
            />
          </div>

          {/* Character Count */}
          <div className="flex justify-between items-center mt-2">
            <AnimatePresence>
              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-red-600 text-sm flex items-center gap-1"
                >
                  <span className="text-red-500">●</span>
                  {errors.message.message}
                </motion.p>
              )}
            </AnimatePresence>
            <span className="text-xs text-gray-500 font-lato">
              {formValues.message?.length || 0} / 1000
            </span>
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex gap-4 pt-4"
        >
          <motion.button
            type="submit"
            disabled={!isValid || isSubmitting}
            whileHover={!isSubmitting ? { scale: 1.05 } : {}}
            whileTap={!isSubmitting ? { scale: 0.95 } : {}}
            className={`flex-1 py-4 px-8 rounded-lg font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
              isSubmitting || !isValid
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#1B5E20] hover:bg-[#0D3B16] shadow-lg hover:shadow-xl'
            }`}
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
                جاري الإرسال...
              </>
            ) : (
              <>
                <MessageSquare className="w-5 h-5" />
                إرسال الرسالة
              </>
            )}
          </motion.button>

          <motion.button
            type="reset"
            onClick={() => {
              reset();
              setSubmitSuccess(false);
              setSubmitError(null);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="py-4 px-8 rounded-lg font-bold text-[#1B5E20] border-2 border-[#C9A961] hover:bg-[#F5F1E8] transition-all duration-300"
          >
            مسح
          </motion.button>
        </motion.div>

        {/* Form Info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-sm text-gray-600 font-lato"
        >
          سنرد على استفسارك في أسرع وقت ممكن. شكراً لتواصلك معنا!
        </motion.p>
      </motion.form>
    </div>
  );
}
