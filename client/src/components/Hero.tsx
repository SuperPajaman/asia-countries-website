export default function Hero() {
  return (
    <div
      className="relative h-96 bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663521404029/8WuqshSXH8657pG9GQprif/asia_hero_bg-ip5szbcpgoyzse7DkFGwFE.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">亚洲国家及国旗</h1>
        <p className="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto">
          探索亚洲 48 个国家的地理分布、文化特色和基本信息
        </p>
      </div>
    </div>
  );
}
