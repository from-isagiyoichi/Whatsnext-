interface EventCardProps {
  image: string;
  title: string;
  subtitle: string;
}

export function EventCard({ image, title, subtitle }: EventCardProps) {
  return (
    <div className="relative w-full h-[450px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl">
      <img 
        src={image} 
        alt={title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-white text-3xl font-bold tracking-wider mb-2">
          {title}
        </h3>
        <p className="text-white/70 text-sm tracking-wide">
          {subtitle}
        </p>
      </div>
    </div>
  );
}