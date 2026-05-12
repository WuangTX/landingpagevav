import { siteConfig, footerLinks, contactInfo } from '../data/content';
import ScrollReveal from './ScrollReveal';

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-wood-deep text-white">
      {/* Main Footer */}
      <div className="container-max section-padding pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <ScrollReveal>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-wood-light flex items-center justify-center">
                  <span className="text-wood-deep font-heading font-bold text-lg">V</span>
                </div>
                <span className="font-heading text-xl font-bold tracking-wide">VAV Furniture</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Đơn vị thiết kế và thi công nội thất gỗ cao cấp hàng đầu tại Đà Nẵng. Kiến trúc độc bản - Tận tâm từng chi tiết.
              </p>
              <p className="text-wood-light font-heading font-bold italic text-lg">
                "Niềm tin trao Giá trị"
              </p>
            </div>
          </ScrollReveal>

          {/* Services Links */}
          <ScrollReveal delay={0.1}>
            <h4 className="text-sm font-medium tracking-widest uppercase mb-6 text-warm-stone">Dịch Vụ</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Company Links */}
          <ScrollReveal delay={0.2}>
            <h4 className="text-sm font-medium tracking-widest uppercase mb-6 text-warm-stone">Công Ty</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal delay={0.3}>
            <h4 className="text-sm font-medium tracking-widest uppercase mb-6 text-warm-stone">Liên Hệ</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>{contactInfo.address}</li>
              <li>
                <a href={`tel:${contactInfo.hotline}`} className="hover:text-white transition-colors">
                  {contactInfo.hotline}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors break-all">
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a href={`https://${contactInfo.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {contactInfo.website}
                </a>
              </li>
            </ul>
          </ScrollReveal>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10">
        <div className="container-max px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            MST: {siteConfig.taxCode} | GPKD: {siteConfig.taxCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
