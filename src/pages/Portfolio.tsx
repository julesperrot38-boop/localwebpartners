import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { useTranslation } from '@/contexts/LanguageContext';
import ClientProjects from '@/components/portfolio/ClientProjects';


const Portfolio = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen" style={{ background: 'hsl(var(--bg-dark))' }}>
      <SEOHead 
        title="Portfolio LocalWeb Partners - Nos Réalisations Sites Web"
        description="Découvrez nos réalisations : Ti Koban, food truck de pizzas artisanales à Arzon, et Cristina Balaceanu, conseil en création d'entreprise à Malte."
        keywords="portfolio agence web, réalisations site web, exemples sites vitrine"
        canonicalUrl="https://localwebpartners.fr/portfolio"
      />
      <Navbar />
      
      {/* Hero */}
      <header className="pt-24 pb-16 md:pt-32 md:pb-20" style={{ background: 'hsl(var(--bg-dark))' }}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="section-eyebrow">Portfolio</span>
            <h1 className="section-title animate-fade-in-up">{t('portfolio', 'title')}</h1>
            <p className="section-subtitle animate-fade-in-up animation-delay-100">{t('portfolio', 'subtitle')}</p>
          </div>
        </div>
      </header>

      <ClientProjects />


      <Footer />
    </div>
  );
};

export default Portfolio;
