import { Region } from '@/data/countries';

interface RegionCardProps {
  region: Region;
  isSelected: boolean;
  onSelect: () => void;
}

export default function RegionCard({ region, isSelected, onSelect }: RegionCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`p-6 rounded-lg transition-all duration-300 transform hover:scale-105 ${
        isSelected
          ? 'ring-2 ring-accent shadow-lg scale-105'
          : 'hover:shadow-lg'
      }`}
      style={{
        backgroundColor: isSelected ? region.color : `${region.color}20`,
        borderColor: region.color
      }}
    >
      <h3 className="font-bold text-lg mb-1" style={{ color: isSelected ? '#0F172A' : region.color }}>
        {region.name}
      </h3>
      <p className="text-sm" style={{ color: isSelected ? '#0F172A' : '#CBD5E1' }}>
        {region.nameEn}
      </p>
    </button>
  );
}
