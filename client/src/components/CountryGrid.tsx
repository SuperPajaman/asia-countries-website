import { Country } from '@/data/countries';
import CountryCard from './CountryCard';

interface CountryGridProps {
  countries: Country[];
}

export default function CountryGrid({ countries }: CountryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-in fade-in duration-500">
      {countries.map(country => (
        <CountryCard key={country.nameEn} country={country} />
      ))}
    </div>
  );
}
