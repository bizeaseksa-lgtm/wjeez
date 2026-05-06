import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, FileText, BarChart3, Bell, Zap } from "lucide-react";
import { useState } from "react";
import { AnimatedCard, AnimatedIcon, AnimatedButton, AnimatedNumber, ScrollReveal } from "@/components/AnimatedCard";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import partners from "@/assets/partners.png";
import navLogo from "@/assets/nav-logo.png";

/**
 * DESIGN PHILOSOPHY: Luxury Minimalism with Heritage Touch
 * - Saudi Green (#1B5E20) as primary color
 * - Shadow Gold (#C9A961) as accent
 * - Cream background (#F5F1E8) with subtle geometric patterns
 * - Playfair Display for headings (elegant, premium)
 * - Lato for body text (clean, readable)
 * - Generous whitespace and soft shadows for luxury feel
 * - Smooth animations for enhanced user experience
 */

export default function Home() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: Users,
      title: "إدارة الموارد البشرية",
      description: "تشغيل كامل للموارد البشرية وإدارة الموظفين من التوظيف إلى التقاعد",
      features: ["إدارة الموظفين", "تحسين الأداء", "تقليل المخاطر"],
      color: "from-green-600 to-green-700",
    },
    {
      icon: FileText,
      title: "الخدمات الحكومية الإلكترونية",
      description: "تنفيذ المعاملات الحكومية ومتابعة التحديثات النظامية",
      features: ["تنفيذ المعاملات", "ربط الجهات", "ضمان الامتثال"],
      color: "from-green-700 to-green-800",
    },
    {
      icon: BarChart3,
      title: "العمليات المالية والمحاسبية",
      description: "إدارة الحسابات والميزانيات وأتمتة السجلات المالية",
      features: ["إدارة الحسابات", "تقارير مالية", "استدامة النمو"],
      color: "from-green-600 to-green-700",
    },
  ];

  const stats = [
    { number: "64+", label: "عميل", icon: "👥" },
    { number: "105+", label: "مشروع", icon: "📊" },
    { number: "13,710+", label: "طلب منجز", icon: "✓" },
  ];

  const features = [
    { icon: Users, label: "الموظفين", color: "bg-green-100" },
    { icon: FileText, label: "المهام", color: "bg-green-100" },
    { icon: BarChart3, label: "التقارير", color: "bg-green-100" },
    { icon: Zap, label: "المشاريع", color: "bg-green-100" },
    { icon: Bell, label: "التنبيهات", color: "bg-green-100" },
    { icon: BarChart3, label: "الإحصائيات", color: "bg-green-100" },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F1E8] via-[#FBF8F3] to-[#F5F1E8]">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E8D5C4]"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between relative">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E8D5C4]">
              <img src={navLogo} alt="شعار وجيز" className="w-full h-full object-cover" />
            </div>
            <span className="font-playfair text-xl font-bold text-[#1B5E20]">وجيز لخدمات الأعمال</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-[#C9A961]/60 bg-white px-2 py-1.5 shadow-sm">
            {["الخدمات", "المنصة", "عن الشركة"].map((item, i) => (
              <motion.a
                key={i}
                href={`#${item === "الخدمات" ? "services" : item === "المنصة" ? "platform" : "about"}`}
                className={`px-6 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                  i === 0
                    ? "bg-[#1B5E20] text-white border-[#1B5E20] shadow-sm"
                    : "bg-white text-[#1B5E20] border-transparent hover:border-[#C9A961]/70 hover:bg-[#F5F1E8]"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
            <a href="#contact">
              <AnimatedButton className="bg-transparent hover:bg-[#F5F1E8] text-[#1B5E20] px-6 py-2 rounded-full border border-[#C9A961] text-sm font-medium">
                تواصل معنا
              </AnimatedButton>
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663083140996/ikog9BUi5cFTC4fguPBr7j/hero-background-jjm9M4hoYVWdzXjQohpxQe.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal className="space-y-8">
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="font-playfair text-5xl md:text-6xl font-bold text-[#1B5E20] leading-tight"
                >
                  نشاركك رحلة النمو
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-xl text-gray-700 font-lato"
                >
                  إنجاز عملياتك التشغيلية أصبح سهلاً
                </motion.p>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg text-gray-600 leading-relaxed font-lato"
              >
                فريق عمليات متكامل يدير الموارد البشرية والعمليات الحكومية والعمليات المالية والمحاسبية عبر منصة سحابية تتيح لك متابعة أعمالك بسهولة.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <a href="/hr-details">
                  <AnimatedButton className="bg-[#1B5E20] hover:bg-[#0D3B16] text-white text-lg py-6 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all">
                    المزيد من التفاصيل
                    <ArrowRight className="mr-2 w-5 h-5" />
                  </AnimatedButton>
                </a>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-[#C9A961] text-[#1B5E20] hover:bg-[#F5F1E8] text-lg py-6 px-8 rounded-lg border-2"
                >
                  تواصل عبر واتساب
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="pt-4 space-y-3"
              >
                {["متابعة سهلة من أي مكان", "فريق متخصص يعمل معك", "حلول شاملة ومتكاملة"].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C9A961]" />
                    <span className="text-gray-700 font-lato">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </ScrollReveal>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden md:block"
            >
              <motion.img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663083140996/ikog9BUi5cFTC4fguPBr7j/services-illustration-HxUbDJThCkgxbHQC4s6bEs.webp"
                alt="Business Operations"
                className="w-full h-auto drop-shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section id="platform" className="py-20 md:py-32 bg-white/50">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E20] mb-4">
              متابعة أسهل
            </h2>
            <p className="text-xl text-gray-600 font-lato max-w-2xl mx-auto">
              إدارة شركتك بالكامل من الجوال أو الويب بكل سهولة
            </p>
          </ScrollReveal>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group p-6 bg-white rounded-xl border border-[#E8D5C4] hover:shadow-lg hover:border-[#C9A961] transition-all duration-300 text-center"
                >
                  <motion.div
                    className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4`}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-6 h-6 text-[#1B5E20]" />
                  </motion.div>
                  <p className="text-gray-700 font-lato font-medium">{feature.label}</p>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] rounded-2xl overflow-hidden shadow-2xl"
          >
            <motion.img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663083140996/ikog9BUi5cFTC4fguPBr7j/platform-dashboard-GWvmsChgVrJotFwxev9f64.webp"
              alt="Dashboard"
              className="w-full h-auto"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E20] mb-4">
              ماذا سنقدم لك؟
            </h2>
            <p className="text-xl text-gray-600 font-lato">
              خدمات متكاملة تغطي جميع احتياجات عملك
            </p>
          </ScrollReveal>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <AnimatedCard
                  key={i}
                  delay={i * 0.15}
                  onClick={() => setActiveService(i)}
                  className={`group cursor-pointer p-8 rounded-2xl border-2 transition-all duration-300 service-card ${
                    activeService === i
                      ? "border-[#C9A961] bg-gradient-to-br from-[#1B5E20]/5 to-[#C9A961]/5 shadow-xl"
                      : "border-[#E8D5C4] bg-white hover:border-[#C9A961]"
                  }`}
                >
                  <AnimatedIcon className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all ${
                    activeService === i
                      ? "bg-[#1B5E20] text-white"
                      : "bg-[#F5F1E8] text-[#1B5E20] group-hover:bg-[#C9A961] group-hover:text-white"
                  }`}>
                    <Icon className="w-7 h-7" />
                  </AnimatedIcon>

                  <h3 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 font-lato mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {activeService === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-3 pt-6 border-t border-[#E8D5C4]"
                    >
                      {service.features.map((feature, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: j * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-2 h-2 bg-[#C9A961] rounded-full" />
                          <span className="text-gray-700 font-lato">{feature}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatedCard>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section id="contact" className="py-20 md:py-32 bg-white/50">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E20] mb-4">
              الخدمات التفصيلية
            </h2>
          </ScrollReveal>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { title: "تأسيس وتشغيل الأعمال", items: ["تحويل الشركة إلى مؤسسة", "الاستثمار الأجنبي", "الإقامة المميزة"] },
              { title: "الاستشارات والإدارة", items: ["التخطيط الاستراتيجي", "إدارة المشاريع", "التحول الرقمي"] },
              { title: "خدمات الموارد البشرية", items: ["التوظيف", "الرواتب", "تقييم الأداء"] },
              { title: "الخدمات المحاسبية", items: ["الميزانية", "الجرد", "التقارير المالية"] },
              { title: "الخدمات الحكومية", items: ["التعامل مع الوزارات", "إنهاء المعاملات", "المتابعة المستمرة"] },
              { title: "خدمات إضافية", items: ["الاستشارات المتخصصة", "التدريب والتطوير", "الدعم المستمر"] },
            ].map((category, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(27, 94, 32, 0.15)" }}
                className="p-8 bg-white rounded-xl border border-[#E8D5C4] hover:border-[#C9A961] transition-all duration-300 group"
              >
                <h3 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-6 group-hover:text-[#C9A961] transition">
                  {category.title}
                </h3>
                <ul className="space-y-4">
                  {category.items.map((item, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: j * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-2 h-2 bg-[#C9A961] rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-700 font-lato">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#1B5E20] to-[#0D3B16] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663083140996/ikog9BUi5cFTC4fguPBr7j/footer-pattern-C5LeNmt5m7q4y2iQAWjEgs.webp')",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-12 text-center"
          >
            {stats.map((stat, i) => (
              <motion.div key={i} variants={itemVariants} className="group">
                <AnimatedNumber
                  value={stat.number}
                  className="inline-flex items-center justify-center min-w-[180px] px-4 py-2 rounded-xl text-5xl md:text-6xl font-bold text-[#C9A961] mb-3 bg-white/5 border border-white/10 group-hover:text-white group-hover:bg-white/10 transition"
                />
                <p className="text-xl text-white/90 font-lato">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <motion.img
                src={partners}
                alt="شعارات الجهات الشريكة"
                className="w-full h-auto"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
            <ScrollReveal className="space-y-8">
              <div>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                  من نحن؟
                </h2>
                <p className="text-lg text-gray-600 font-lato leading-relaxed mb-6">
                  نحن فريق متخصص في تشغيل العمليات الإدارية والمالية والحكومية للشركات والمؤسسات. نؤمن بأن النجاح يأتي من خلال الشراكة الحقيقية مع عملائنا.
                </p>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {[
                  { title: "رؤيتنا", desc: "أن نكون الشريك المثالي لأصحاب الأعمال في تحقيق أهدافهم" },
                  { title: "رسالتنا", desc: "تقديم خدمات واستشارات عالية الجودة باستخدام أحدث التقنيات" },
                ].map((item, i) => (
                  <motion.div key={i} variants={itemVariants}>
                    <h3 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 font-lato">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h3 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-3">قيمنا</h3>
                <ul className="space-y-2">
                  {["المصداقية", "الشفافية", "السرية", "الحلول الذكية"].map((value, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-center gap-3 text-gray-600 font-lato"
                    >
                      <div className="w-2 h-2 bg-[#C9A961] rounded-full" />
                      {value}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-[#1B5E20]/95 to-[#2E7D32]/95 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, #C9A961 0%, transparent 50%)",
          }} />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <ScrollReveal className="space-y-6">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              هل أنت مستعد لتحويل عملك؟
            </h2>
            <p className="text-xl text-white/90 font-lato mb-8 max-w-2xl mx-auto">
              دعنا نساعدك في تحقيق أهدافك من خلال حلول متكاملة وفريق متخصص
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <AnimatedButton className="bg-[#C9A961] hover:bg-[#B8975A] text-[#1B5E20] text-lg py-6 px-8 rounded-lg shadow-lg font-bold">
                احجز موعد استشارة مجانية
                <ArrowRight className="mr-2 w-5 h-5" />
              </AnimatedButton>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white/10 text-lg py-6 px-8 rounded-lg"
              >
                تواصل معنا
              </motion.button>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 md:py-32 bg-white/50">
        <div className="container mx-auto px-4">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E20] mb-4">
              تواصل معنا
            </h2>
            <p className="text-xl text-gray-600 font-lato max-w-2xl mx-auto">
              هل لديك أي استفسارات؟ نحن هنا للمساعدة. املأ النموذج أدناه وسنرد عليك في أقرب وقت
            </p>
          </ScrollReveal>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B5E20] text-white py-4 border-t border-[#2E7D32]">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center justify-center mb-3"
          >
            <motion.div variants={itemVariants}>
              <ul className="flex items-center gap-5 text-white/80">
                <li>
                  <motion.a href="#" className="hover:text-[#C9A961] transition" whileHover={{ y: -2 }} aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.72h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.15V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4V9Z" />
                    </svg>
                  </motion.a>
                </li>
                <li>
                  <motion.a href="#" className="hover:text-[#C9A961] transition" whileHover={{ y: -2 }} aria-label="Snapchat">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M12 2.2c-2.9 0-5.2 2.2-5.2 5v2.2c0 .4-.2.7-.6.9l-1.3.7c-.5.3-.4 1 .2 1.2l1.2.4c.3.1.5.3.6.6.4 1.5 1.5 2.7 3 3.2.2.1.4.2.4.4v.8c0 .4-.3.7-.7.7H8.8c-.4 0-.8.3-.8.8v.2c0 .4.3.8.8.8h6.4c.4 0 .8-.3.8-.8V19c0-.4-.3-.8-.8-.8h-.8c-.4 0-.7-.3-.7-.7v-.8c0-.2.2-.4.4-.4 1.5-.5 2.6-1.7 3-3.2.1-.3.3-.5.6-.6l1.2-.4c.6-.2.7-.9.2-1.2l-1.3-.7a1 1 0 0 1-.6-.9V7.2c0-2.8-2.3-5-5.2-5Z" />
                    </svg>
                  </motion.a>
                </li>
                <li>
                  <motion.a href="#" className="hover:text-[#C9A961] transition" whileHover={{ y: -2 }} aria-label="X">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M18.9 3H22l-6.8 7.8L23 21h-6.2l-4.8-6.3L6.4 21H3.3l7.3-8.3L1 3h6.4l4.3 5.7L18.9 3Zm-1.1 16h1.7L6.4 4.9H4.6L17.8 19Z" />
                    </svg>
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="border-t border-[#2E7D32] pt-3 text-center text-white/60 font-lato text-sm"
          >
            <p>جميع الحقوق محفوظة لدى وجيز لخدمات الاعمال،</p>
            <p>السجل التجاري: 1010773259 - الرقم الضريبي: 320569661500003</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
