interface HeroBannerProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
}

const HeroBanner = ({ title, subtitle, backgroundImage }: HeroBannerProps) => {
  return (
    <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-charcoal/60" />
      </div>
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-3">{title}</h1>
        {subtitle && <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
};

export default HeroBanner;
