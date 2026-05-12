import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { materials } from '../data/content';

export default function Materials() {
  const [activeId, setActiveId] = useState(1);
  const scrollRef = useRef(null);

  const active = materials.find((m) => m.id === activeId) || materials[0];

  return (
    <section id="materials" className="section-padding bg-white">
      <div className="container-max">
        <SectionTitle
          subtitle="Vật Liệu Cao Cấp"
          title="Nguồn Gỗ Chất Lượng"
          description="Chúng tôi chỉ sử dụng các loại gỗ cao cấp được tuyển chọn khắt khe, đảm bảo độ bền và vẻ đẹp vượt thời gian cho từng công trình."
        />

        {/* Material tabs / horizontal scroll */}
        <ScrollReveal>
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 mb-12 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {materials.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setActiveId(mat.id)}
                className={`snap-start flex-shrink-0 px-8 py-4 text-sm tracking-wider uppercase font-medium transition-all duration-300 ${
                  activeId === mat.id
                    ? 'bg-wood-dark text-white shadow-lg'
                    : 'bg-warm-gray text-gray-600 hover:bg-warm-stone'
                }`}
              >
                {mat.name}
                <span className="block text-xs font-normal mt-1 opacity-70">{mat.engName}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Active material detail */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <ScrollReveal direction="right" key={activeId}>
            <motion.div
              key={activeId}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square"
              style={{
                background: `linear-gradient(135deg, ${active.color}, ${active.color}dd, ${active.color}aa)`,
              }}
            >
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <p className="text-6xl font-heading font-bold mb-4">{active.name.split(' ').pop()}</p>
                  <p className="text-sm tracking-[0.3em] uppercase opacity-80">{active.engName}</p>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Details */}
          <ScrollReveal direction="left" key={`detail-${activeId}`}>
            <motion.div
              key={`d-${activeId}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-3xl font-heading font-bold text-gray-800 mb-6">{active.name}</h3>
              <p className="text-gray-600 leading-relaxed mb-8">{active.description}</p>

              <div className="space-y-3">
                <p className="text-sm font-medium text-wood-dark uppercase tracking-wider mb-4">Đặc tính nổi bật</p>
                {active.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-wood flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
