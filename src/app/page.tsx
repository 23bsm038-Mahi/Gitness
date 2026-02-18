import HeroSection from '@/components/HeroSection';

export default function Home() {
  return (
    <HeroSection
      title="Level Up Your Game"
      subtitle="Discover the future of gaming with cutting-edge titles, exclusive deals, and immersive experiences."
      ctaButtons={[
        { label: 'Shop Now', href: '/store' },
        { label: 'View Deals', href: '/deals' },
      ]}
      splineEmbed={true}
    />
  );
}
