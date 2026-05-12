import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { contactInfo } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-3.5 bg-white border border-gray-200 text-gray-800 placeholder-gray-400 focus:border-wood focus:ring-1 focus:ring-wood/20 outline-none transition-all duration-300 text-sm";

  return (
    <section id="contact" className="section-padding bg-warm-gray">
      <div className="container-max">
        <SectionTitle
          subtitle="Liên Hệ"
          title="Nhận Tư Vấn Ngay"
          description="Hãy để lại thông tin, đội ngũ chuyên viên của VAV Furniture sẽ liên hệ tư vấn miễn phí trong thời gian sớm nhất."
        />

        <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 text-center border border-gray-100"
              >
                <div className="w-16 h-16 bg-wood/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-wood-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-800 mb-3">Cảm ơn Quý khách!</h3>
                <p className="text-gray-500">Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 lg:p-10 border border-gray-100 space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Họ và tên *"
                    required
                    className={inputClass}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Số điện thoại *"
                    required
                    className={inputClass}
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className={inputClass}
                  />
                </div>
                <div>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Loại hình quan tâm</option>
                    <option value="biet-thu">Nội thất Biệt thự / Nhà phố</option>
                    <option value="chung-cu">Nội thất Căn hộ Chung cư</option>
                    <option value="van-phong">Nội thất Văn phòng / Công ty</option>
                    <option value="nha-hang">Nội thất Nhà hàng / Khách sạn</option>
                    <option value="khac">Khác</option>
                  </select>
                </div>
                <div>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Nội dung yêu cầu tư vấn..."
                    rows={4}
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-wood-dark hover:bg-wood text-white py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 hover:shadow-lg hover:shadow-wood/25"
                >
                  Gửi Yêu Cầu Tư Vấn
                </button>
              </form>
            )}
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal className="lg:col-span-2" delay={0.2} direction="left">
            <div className="space-y-8">
              <div>
                <h3 className="font-heading font-bold text-gray-800 text-lg mb-6">Thông Tin Liên Hệ</h3>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-wood-dark flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Trụ sở chính</p>
                      <p className="text-sm text-gray-500 mt-0.5">{contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-wood-dark flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Hotline</p>
                      <a href={`tel:${contactInfo.hotline}`} className="text-sm text-wood-dark hover:text-wood font-medium mt-0.5 block transition-colors">
                        {contactInfo.hotline}
                      </a>
                      <a href={`tel:${contactInfo.hotline2}`} className="text-sm text-wood-dark hover:text-wood font-medium block transition-colors">
                        {contactInfo.hotline2}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-wood-dark flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Email</p>
                      <a href={`mailto:${contactInfo.email}`} className="text-sm text-wood-dark hover:text-wood mt-0.5 block transition-colors">
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-wood-dark flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Xưởng sản xuất</p>
                      <p className="text-sm text-gray-500 mt-0.5">{contactInfo.workshop}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="bg-wood-dark p-6">
                <p className="text-white font-heading font-bold text-lg mb-2">Cần tư vấn gấp?</p>
                <p className="text-gray-300 text-sm mb-4">Gọi ngay hotline để được hỗ trợ miễn phí</p>
                <a
                  href={`tel:${contactInfo.hotline}`}
                  className="inline-flex items-center gap-2 text-white font-heading font-bold text-2xl hover:text-wood-light transition-colors"
                >
                  {contactInfo.hotline}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
