import ScrollReveal from './ScrollReveal';
import SectionTitle from './SectionTitle';
import { projects } from '../data/content';

function formatMoney(value) {
  return value;
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section-padding bg-warm-gray">
      <div className="container-max">
        <SectionTitle
          subtitle="Dự Án Tiêu Biểu"
          title="Công Trình Đã Thực Hiện"
          description="Những dự án tiêu biểu được VAV Furniture thiết kế và thi công trên toàn quốc, khẳng định năng lực và uy tín thương hiệu."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1}>
              <div className="group relative bg-white overflow-hidden cursor-pointer">
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-wood-light text-xs tracking-wider uppercase">{project.category}</span>
                    <h3 className="text-white font-heading font-bold text-lg mt-2 mb-1">{project.name}</h3>
                    <p className="text-gray-300 text-sm">{project.location}</p>
                    <div className="flex gap-4 mt-3 text-sm text-gray-400">
                      <span>{project.material}</span>
                      <span className="text-wood-light font-medium">{project.value}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom info (visible by default) */}
                <div className="p-5 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="font-heading font-bold text-gray-800 truncate">{project.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{project.location}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
