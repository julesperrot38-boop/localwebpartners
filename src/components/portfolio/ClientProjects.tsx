import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/contexts/LanguageContext';
import { tr, type L10n } from '@/lib/pricing';
import { ProjectDeck, type Project } from '@/components/ui/scroll-stacking-cards';

const l = (fr: string, en: string, es: string, de: string, mt: string): L10n => ({ fr, en, es, de, mt });

/* Real client websites. The screenshot is the site's landing page; the corner button opens the live site. */
const PROJECTS = [
  {
    name: 'Ti Koban',
    url: 'https://tikoban.com',
    image: '/images/portfolio/tikoban.webp',
    accent: '#2f5a1d',
    category: l('Food truck · Pizzeria artisanale', 'Food truck · Artisan pizzeria', 'Food truck · Pizzería artesanal', 'Foodtruck · Handwerkliche Pizzeria', 'Food truck · Pizzerija artiġjanali'),
    place: l('Arzon, Presqu\'île de Rhuys', 'Arzon, Rhuys peninsula, France', 'Arzon, península de Rhuys, Francia', 'Arzon, Halbinsel Rhuys, Frankreich', 'Arzon, peniżola ta\' Rhuys, Franza'),
    summary: l(
      'Site vitrine pour un food truck de pizzas artisanales : carte, horaires, points de vente et commande par téléphone.',
      'Showcase website for an artisan pizza food truck: menu, opening hours, pitches and phone ordering.',
      'Sitio web para un food truck de pizzas artesanales: carta, horarios, puntos de venta y pedido por teléfono.',
      'Website für einen Pizza-Foodtruck: Speisekarte, Öffnungszeiten, Standorte und Bestellung per Telefon.',
      'Sit għal food truck ta\' pizzas artiġjanali: menu, ħinijiet, postijiet u ordni bit-telefon.',
    ),
  },
  {
    name: 'Cristina Balaceanu',
    url: 'https://cristinabalaceanu.com',
    image: '/images/portfolio/cristina-balaceanu.webp',
    accent: '#6d0064',
    category: l('Conseil & création d\'entreprise', 'Business consulting & company setup', 'Consultoría y creación de empresas', 'Unternehmensberatung & Firmengründung', 'Konsulenza u twaqqif ta\' kumpaniji'),
    place: l('Malte', 'Malta', 'Malta', 'Malta', 'Malta'),
    summary: l(
      'Site pour une consultante qui accompagne entrepreneurs et investisseurs dans leur implantation à Malte.',
      'Website for a consultant who helps entrepreneurs and investors set up in Malta.',
      'Sitio para una consultora que acompaña a emprendedores e inversores a establecerse en Malta.',
      'Website für eine Beraterin, die Gründer und Investoren bei der Ansiedlung auf Malta begleitet.',
      'Sit għal konsulenta li tgħin lill-intraprendituri u lill-investituri jistabbilixxu ruħhom f\'Malta.',
    ),
  },
];

const TEXT = {
  eyebrow: l('Réalisations', 'Our work', 'Trabajos', 'Projekte', 'Ix-xogħol tagħna'),
  title: l('Ce que nous avons créé', 'What we have built', 'Lo que hemos creado', 'Was wir gestaltet haben', 'Dak li bnejna'),
  subtitle: l(
    'De vrais sites, en ligne, pour de vraies entreprises. Faites défiler pour les découvrir, puis cliquez pour les visiter.',
    'Real websites, live, for real businesses. Scroll to discover them, then click to visit.',
    'Sitios reales, en línea, para empresas reales. Desplázate para descubrirlos y haz clic para visitarlos.',
    'Echte Websites, online, für echte Unternehmen. Scrollen Sie, um sie zu entdecken, und klicken Sie, um sie zu besuchen.',
    'Siti veri, online, għal negozji veri. Agħmel scroll biex tiskoprihom u agħfas biex iżżurhom.',
  ),
  visit: l('Visiter', 'Visit', 'Visitar', 'Besuchen', 'Żur'),
  newTab: l('s\'ouvre dans un nouvel onglet', 'opens in a new tab', 'se abre en una nueva pestaña', 'öffnet in neuem Tab', 'jiftaħ f\'tab ġdida'),
  homepage: l('Page d\'accueil de', 'Homepage of', 'Página de inicio de', 'Startseite von', 'Il-paġna ewlenija ta\''),
  region: l('Nos réalisations', 'Our projects', 'Nuestros proyectos', 'Unsere Projekte', 'Il-proġetti tagħna'),
  nextKicker: l('Et ensuite ?', 'What\'s next?', '¿Y ahora?', 'Und als Nächstes?', 'U issa?'),
  nextTitle: l('Votre site pourrait être le prochain.', 'Your website could be next.', 'Tu sitio podría ser el próximo.', 'Ihre Website könnte die nächste sein.', 'Is-sit tiegħek jista\' jkun li jmiss.'),
  nextText: l(
    'Parlez-nous de votre activité : maquette et devis offerts, réponse sous 24 h.',
    'Tell us about your business: free mockup and quote, reply within 24 h.',
    'Cuéntanos tu actividad: maqueta y presupuesto gratis, respuesta en 24 h.',
    'Erzählen Sie uns von Ihrem Unternehmen: kostenloser Entwurf und Angebot, Antwort in 24 Std.',
    'Għidilna dwar in-negozju tiegħek: mockup u kwotazzjoni b\'xejn, tweġiba fi 24 siegħa.',
  ),
  nextCta: l('Démarrer mon projet', 'Start my project', 'Empezar mi proyecto', 'Mein Projekt starten', 'Ibda l-proġett tiegħi'),
};

const GROUND = '#121212';

export default function ClientProjects() {
  const { language } = useTranslation();
  const projects: Project[] = PROJECTS.map((p) => ({
    name: p.name,
    url: p.url,
    image: p.image,
    accent: p.accent,
    category: tr(p.category, language),
    place: tr(p.place, language),
    summary: tr(p.summary, language),
  }));

  const finale = (
    <div
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden px-6 text-center max-sm:aspect-[4/5]"
      style={{ background: `radial-gradient(80% 70% at 50% 40%, hsl(var(--accent-teal) / 0.28), transparent 70%), ${GROUND}` }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(hsl(0 0% 100%) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
      <p className="relative font-mono text-xs uppercase tracking-[0.25em]" style={{ color: 'hsl(var(--accent-teal))' }}>// {tr(TEXT.nextKicker, language)}</p>
      <h3 className="relative mt-4 max-w-[16ch] text-4xl font-extrabold leading-[1] tracking-tight sm:text-6xl" style={{ color: 'hsl(var(--silver))' }}>
        {tr(TEXT.nextTitle, language)}
      </h3>
      <p className="relative mt-5 max-w-md text-base sm:text-lg" style={{ color: 'hsl(var(--silver) / 0.75)' }}>{tr(TEXT.nextText, language)}</p>
      <Link
        to="/contact"
        className="relative mt-8 inline-flex items-center gap-2 px-8 py-4 text-[0.75rem] font-extrabold uppercase tracking-[0.2em] transition-transform duration-300 hover:-translate-y-1"
        style={{ background: 'hsl(var(--accent-teal))', color: 'hsl(var(--bg-dark))', clipPath: 'polygon(0 0, 100% 0, 100% 70%, 90% 100%, 0 100%)' }}
      >
        {tr(TEXT.nextCta, language)}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <div style={{ background: GROUND, borderTop: '1px solid hsl(0 0% 88% / 0.08)' }}>
      <div className="container mx-auto px-4 pb-4 pt-20 lg:px-8">
        <div className="max-w-2xl">
          <span className="section-eyebrow">{tr(TEXT.eyebrow, language)}</span>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl" style={{ color: 'hsl(var(--silver))' }}>{tr(TEXT.title, language)}</h2>
          <p className="text-lg" style={{ color: 'hsl(var(--silver) / 0.7)' }}>{tr(TEXT.subtitle, language)}</p>
        </div>
      </div>
      <ProjectDeck
        projects={projects}
        ground={GROUND}
        finale={finale}
        labels={{
          visit: tr(TEXT.visit, language),
          newTab: tr(TEXT.newTab, language),
          homepage: (h) => `${tr(TEXT.homepage, language)} ${h}`,
          region: tr(TEXT.region, language),
        }}
      />
    </div>
  );
}
