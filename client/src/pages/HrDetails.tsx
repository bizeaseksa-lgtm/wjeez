import { motion } from "framer-motion";

export default function HrDetails() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F1E8] via-[#FBF8F3] to-[#F5F1E8] py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-white/90 rounded-2xl border border-[#E8D5C4] shadow-xl p-8 md:p-12"
        >
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-[#1B5E20] mb-6">
            إدارة الموارد البشرية وشؤون الموظفين
          </h1>

          <div className="space-y-5 text-gray-700 font-lato leading-relaxed text-lg">
            <p>
              نقدم حلول إدارة الموارد البشرية وشؤون الموظفين من إجراءات التوظيف والمتابعة اليومية للموظفين إلى إنهاء
              الخدمة للموظف.
            </p>
            <p>
              بدءا من توثيق العقود ومتابعة نسب التوطين وتعديل المهن، إدارة الحضور والانصراف ومتابعة التأمين الطبي، إلى
              تطبيق لائحة الجزاءات، مرورا بالتقييم الذاتي للمنشآت.
            </p>
            <p>الخدمة تشمل إدارة متكاملة لجميع المنصات الإلكترونية الحكومية للمنشأة.</p>
          </div>

          <div className="mt-10">
            <h2 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-4">مميزات الخدمة</h2>
            <ul className="space-y-3 text-gray-700 font-lato text-lg">
              <li className="flex items-start gap-3">
                <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                <span>إدارة إحترافية للموارد البشرية.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                <span>إستباقية في إنجاز المهام.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                <span>تكامل مع الخدمات الإلكترونية.</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 pt-10 border-t border-[#E8D5C4]">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1B5E20] mb-6">
              المنصات الإلكترونية الحكومية
            </h2>

            <div className="space-y-5 text-gray-700 font-lato leading-relaxed text-lg">
              <p>
                نعمل على إدارة المنصات الإلكترونية الحكومية ومتابعة التحديثات الدورية المتعلقة بالمنشأة وبالموظفين، مع
                مواكبة التحديثات النظامية في أنظمة العمل وبرامج الدعم والتوطين والجهات الحكومية عموما، لضمان أقصى
                استفادة من الأنظمة وتجنب المخالفات والغرامات.
              </p>
              <p>
                تشمل الخدمة أكثر من 20 منصة حكومية منها: التأمينات الاجتماعية، المركز السعودي للأعمال، قوى، مدد، مقيم،
                أبشر أعمال، الغرفة التجارية، منصة بلدي.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="font-playfair text-2xl font-bold text-[#1B5E20] mb-4">مميزات الخدمة</h3>
              <ul className="space-y-3 text-gray-700 font-lato text-lg">
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                  <span>إدارة متكاملة للمنصات الحكومية.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                  <span>متابعة مستمرة، ورفع التوصيات.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#C9A961]" />
                  <span>استجابة سريعة للطلبات العاجلة.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-[#E8D5C4]">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1B5E20] mb-3">الأسئلة الشائعة</h2>
            <p className="text-gray-600 font-lato mb-8">إجابات مختصرة لأكثر الأسئلة المتكررة من عملائنا.</p>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  id: "1",
                  question: "سرية المعلومات؟",
                  answer: "تتضمن عقودنا بنودا هامة لضمان سرية معلومات عملائنا",
                },
                {
                  id: "2",
                  question: "كيف يتم التواصل ومتابعة العمل؟",
                  answer: "يتم التواصل ومتابعة المهام عبر تطبيق وجيز، مع اجتماع دوري مع مدير المشروع",
                },
                {
                  id: "3",
                  question: "إنهاء التعاقد؟",
                  answer: "اتفاقيات وعقود شهرية مرنة.",
                },
                {
                  id: "4",
                  question: "هل الاستشارات جميعها مجانية؟",
                  answer:
                    "نقدم لمشتركينا استشارة مجانية وفقا للعقد المبرم، ونوفر استشاريين في جميع التخصصات عند الطلب.",
                },
              ].map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="bg-[#FDFBF7] border border-[#E8D5C4] rounded-xl p-5 shadow-sm"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-[#1B5E20] text-white text-sm font-bold flex items-center justify-center">
                      {item.id}
                    </span>
                    <h3 className="font-playfair text-xl text-[#1B5E20] font-bold">{item.question}</h3>
                  </div>
                  <p className="text-gray-700 font-lato leading-relaxed">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <a
            href="/"
            className="inline-block mt-10 px-6 py-3 rounded-lg border border-[#C9A961] text-[#1B5E20] hover:bg-[#F5F1E8] transition"
          >
            العودة للرئيسية
          </a>
        </motion.div>
      </div>
    </div>
  );
}
