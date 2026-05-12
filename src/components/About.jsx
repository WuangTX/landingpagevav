import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { aboutContent } from '../data/content';

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <SectionTitle
          subtitle={aboutContent.subtitle}
          title={aboutContent.title}
        />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Text */}
          <div className="space-y-8">
            <ScrollReveal delay={0.1}>
              <p className="text-gray-600 leading-relaxed text-lg">
                {aboutContent.philosophy}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="border-l-4 border-wood-medium pl-6 py-2">
                <p className="text-gray-700 italic leading-relaxed">
                  {aboutContent.highlight}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-gray-600 leading-relaxed text-lg">
                {aboutContent.tamDescription}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="inline-flex items-center gap-4 pt-4">
                <div className="w-20 h-20 bg-wood-dark flex items-center justify-center">
                  <span className="text-white text-3xl font-heading font-bold">TÂM</span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-widest text-gray-500">Triết lý của chúng tôi</p>
                  <p className="text-xl font-heading font-bold text-gray-800">Tận Tâm Từng Chi Tiết</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Visual + Stats */}
          <div className="space-y-10">
            <ScrollReveal delay={0.2} direction="left">
              <div className="relative aspect-[4/5] bg-warm-gray overflow-hidden">
                <img
                  src="/images/section-page07.jpg"
                  alt="VAV Furniture - Vật liệu đẹp"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-sm tracking-wider uppercase">Vật Liệu Đẹp</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {aboutContent.stats.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={0.3 + i * 0.1}>
                  <div className="text-center p-4 border border-gray-100 hover:border-wood/30 transition-colors duration-300">
                    <p className="text-3xl md:text-4xl font-heading font-bold text-wood-dark">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-2 tracking-wide uppercase">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
