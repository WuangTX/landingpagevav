import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { services } from '../data/content';

const ServiceIcon = ({ path }) => (
  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

export default function Services() {
  return (
    <section id="services" className="section-padding bg-warm-gray">
      <div className="container-max">
        <SectionTitle
          subtitle="Dịch Vụ"
          title="Lĩnh Vực Hoạt Động"
          description="Với đội ngũ kiến trúc sư giàu kinh nghiệm và thợ tay nghề cao, chúng tôi cung cấp giải pháp nội thất toàn diện cho mọi không gian."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 0.1}>
              <div className="group bg-white p-8 lg:p-10 border border-gray-100 hover:border-wood/20 transition-all duration-500 hover:shadow-xl hover:shadow-wood/5 cursor-default">
                <div className={`inline-flex items-center justify-center w-14 h-14 mb-6 transition-colors duration-500 bg-warm-cream group-hover:bg-wood-dark`}>
                  <span className="text-wood-dark group-hover:text-white transition-colors duration-500">
                    <ServiceIcon path={service.icon} />
                  </span>
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4 group-hover:text-wood-dark transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 w-12 h-0.5 bg-wood/30 group-hover:w-20 group-hover:bg-wood transition-all duration-500" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
