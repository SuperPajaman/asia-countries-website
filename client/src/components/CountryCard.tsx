import { Country, regions } from '@/data/countries';

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  const region = regions.find(r => r.id === country.region);
  const regionColor = region?.color || '#06B6D4';

  return (
    <div
      className="rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer group"
      style={{
        backgroundColor: '#1E293B',
        borderLeft: `4px solid ${regionColor}`
      }}
    >
      {/* Flag Section */}
      <div
        className="h-32 flex items-center justify-center text-6xl transition-all duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${regionColor}15` }}
      >
        {country.flag}
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 text-foreground">{country.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{country.nameEn}</p>

        {/* Info Grid */}
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-muted-foreground">首都：</span>
            <span className="text-foreground ml-1">{country.capital}</span>
          </div>
          <div>
            <span className="text-muted-foreground">人口：</span>
            <span className="text-foreground ml-1">{country.population}</span>
          </div>
          <div>
            <span className="text-muted-foreground">面积：</span>
            <span className="text-foreground ml-1">{country.area}</span>
          </div>
        </div>

        {/* Region Badge */}
        <div className="mt-4 pt-4 border-t border-border">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{ backgroundColor: regionColor }}
          >
            {region?.name}
          </span>
        </div>
      </div>
    </div>
  );
}
