import { useState } from 'react';
import { countries, regions, type Region } from '@/data/countries';
import RegionCard from '@/components/RegionCard';
import CountryGrid from '@/components/CountryGrid';
import Hero from '@/components/Hero';

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<Region['id'] | null>(null);

  const filteredCountries = selectedRegion
    ? countries.filter(c => c.region === selectedRegion)
    : countries;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Hero />

      <div className="container py-16">
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-2 text-center">探索亚洲地区</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            点击下方地区卡片，快速查看该地区的所有国家及其详细信息
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {regions.map(region => (
              <RegionCard
                key={region.id}
                region={region}
                isSelected={selectedRegion === region.id}
                onSelect={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-8">
            <h2 className="text-4xl font-bold mb-2">
              {selectedRegion
                ? `${regions.find(r => r.id === selectedRegion)?.name} - ${filteredCountries.length} 个国家`
                : `所有亚洲国家 - ${filteredCountries.length} 个`}
            </h2>
            {selectedRegion && (
              <button
                onClick={() => setSelectedRegion(null)}
                className="text-accent hover:text-accent/80 transition-colors text-sm"
              >
                清除筛选
              </button>
            )}
          </div>
          <CountryGrid countries={filteredCountries} />
        </section>
      </div>

      <footer className="border-t border-border py-8 mt-20">
        <div className="container text-center text-muted-foreground text-sm">
          <p>© 2026 亚洲国家及国旗展示 | 数据来源：联合国官方统计</p>
        </div>
      </footer>
    </div>
  );
}
