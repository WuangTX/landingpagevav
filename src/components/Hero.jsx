import { motion } from 'framer-motion';
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="VAV Furniture - Nội thất gỗ cao cấp"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-wood-deep/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-max px-6 text-center text-white pt-20">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="text-warm-stone text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Thiết Kế & Thi Công Nội Thất Gỗ Cao Cấp
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold leading-tight mb-8 text-balance"
        >
          VAV FURNITURE
          <br />
          <span className="text-wood-light">NIỀM TIN TRAO GIÁ TRỊ</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Đơn vị thiết kế và thi công nội thất gỗ cao cấp hàng đầu tại Đà Nẵng
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.6}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo('#contact')}
            className="bg-wood-dark hover:bg-wood text-white px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 hover:shadow-xl hover:shadow-wood/30"
          >
            Nhận tư vấn ngay
          </button>
          <button
            onClick={() => scrollTo('#projects')}
            className="border-2 border-white/30 hover:border-white text-white hover:bg-white/10 px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
          >
            Dự án của chúng tôi
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
