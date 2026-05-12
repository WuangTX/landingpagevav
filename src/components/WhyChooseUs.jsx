import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { whyChooseUs } from '../data/content';

const ReasonIcon = ({ path }) => (
  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="container-max">
        <SectionTitle
          subtitle="Tại Sao Chọn Chúng Tôi"
          title="Lợi Thế Cạnh Tranh"
          description="VAV Furniture tự hào mang đến những giá trị khác biệt, tạo nên sự tin tưởng tuyệt đối từ khách hàng."
        />

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {whyChooseUs.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.15}>
              <div className="text-center group">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-warm-cream mb-8 group-hover:bg-wood-dark transition-all duration-500 group-hover:shadow-xl group-hover:shadow-wood/20">
                  <span className="text-wood-dark group-hover:text-white transition-colors duration-500">
                    <ReasonIcon path={item.icon} />
                  </span>
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
