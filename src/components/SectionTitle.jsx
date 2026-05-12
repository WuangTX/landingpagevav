import ScrollReveal from './ScrollReveal';

export default function SectionTitle({ subtitle, title, description, light = false }) {
  return (
    <ScrollReveal className="text-center mb-16 md:mb-20">
      {subtitle && (
        <span className={`inline-block text-sm tracking-[0.2em] uppercase font-medium mb-3 ${light ? 'text-warm-stone' : 'text-wood-medium'}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
