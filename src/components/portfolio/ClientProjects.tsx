import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useTranslation } from '@/contexts/LanguageContext';
import { tr, type L10n } from '@/lib/pricing';

const l = (fr: string, en: string, es: string, de: string, mt: string): L10n => ({ fr, en, es, de, mt });

interface Project {
  id: string;
  name: string;
  url: string;
  host: string;
  image: string;
  category: L10n;
  place: L10n;
  description: L10n;
}

/* Real client websites. The screenshot is the site's landing page; clicking it opens the live site. */
const PROJECTS: Project[] = [
  {
    id: 'tikoban',
    name: 'Ti Koban',
    url: 'https://tikoban.com',
    host: 'tikoban.com',
    image: '/images/portfolio/tikoban.webp',
    category: l('Food truck · Pizzeria artisanale', 'Food truck · Artisan pizzeria', 'Food truck · Pizzería artesanal', 'Foodtruck · Handwerkliche Pizzeria', 'Food truck · Pizzerija artiġjanali'),
    place: l('Arzon, Presqu\'île de Rhuys', 'Arzon, Rhuys peninsula, France', 'Arzon, península de Rhuys, Francia', 'Arzon, Halbinsel Rhuys, Frankreich', 'Arzon, peniżola ta\' Rhuys, Franza'),
    description: l(
      'Site vitrine pour un food truck de pizzas artisanales : la carte, les horaires, les points de vente et la commande par téléphone en un clic.',
      'Showcase website for an artisan pizza food truck: menu, opening hours, pitches and one-tap phone ordering.',
      'Sitio web para un food truck de pizzas artesanales: carta, horarios, puntos de venta y pedido por teléfono en un clic.',
      'Website für einen Foodtruck mit handgemachter Pizza: Speisekarte, Öffnungszeiten, Standorte und Bestellung per Anruf mit einem Klick.',
      'Sit għal food truck ta\' pizzas artiġjanali: il-menu, il-ħinijiet, il-postijiet u ordni bit-telefon bi klikk waħda.',
    ),
  },
  {
    id: 'cristina-balaceanu',
    name: 'Cristina Balaceanu',
    url: 'https://cristinabalaceanu.com',
    host: 'cristinabalaceanu.com',
    image: '/images/portfolio/cristina-balaceanu.webp',
    category: l('Conseil & création d\'entreprise', 'Business consulting & company setup', 'Consultoría y creación de empresas', 'Unternehmensberatung & Firmengründung', 'Konsulenza u twaqqif ta\' kumpaniji'),
    place: l('Malte', 'Malta', 'Malta', 'Malta', 'Malta'),
    description: l(
      'Site pour une consultante qui accompagne entrepreneurs et investisseurs dans leur implantation à Malte : services, coaching et prise de contact.',
      'Website for a consultant who helps entrepreneurs and investors set up in Malta: services, coaching and contact.',
      'Sitio para una consultora que acompaña a emprendedores e inversores a establecerse en Malta: servicios, coaching y contacto.',
      'Website für eine Beraterin, die Gründer und Investoren bei der Ansiedlung auf Malta begleitet: Leistungen, Coaching und Kontakt.',
      'Sit għal konsulenta li tgħin lill-intraprendituri u lill-investituri jistabbilixxu ruħhom f\'Malta: servizzi, coaching u kuntatt.',
    ),
  },
];

const TEXT = {
  eyebrow: l('Réalisations', 'Our work', 'Trabajos', 'Projekte', 'Ix-xogħol tagħna'),
  title: l('Ce que nous avons créé', 'What we have built', 'Lo que hemos creado', 'Was wir gestaltet haben', 'Dak li bnejna'),
  subtitle: l(
    'Des sites en ligne, pour de vraies entreprises. Cliquez sur un projet pour le visiter.',
    'Live websites for real businesses. Click a project to visit it.',
    'Sitios en línea para empresas reales. Haz clic en un proyecto para visitarlo.',
    'Echte Websites für echte Unternehmen. Klicken Sie auf ein Projekt, um es zu besuchen.',
    'Siti online għal negozji veri. Agħfas fuq proġett biex iżżuru.',
  ),
  visit: l('Visiter le site', 'Visit the website', 'Visitar el sitio', 'Website besuchen', 'Żur is-sit'),
  newTab: l('s\'ouvre dans un nouvel onglet', 'opens in a new tab', 'se abre en una nueva pestaña', 'öffnet in neuem Tab', 'jiftaħ f\'tab ġdida'),
};

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

export default function ClientProjects() {
  const { language } = useTranslation();

  return (
    <section className="w-full py-20" style={{ background: 'hsl(var(--bg-section))', borderTop: '1px solid hsl(0 0% 88% / 0.08)' }} aria-labelledby="projects-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="section-eyebrow">{tr(TEXT.eyebrow, language)}</span>
          <h2 id="projects-heading" className="mb-4 text-3xl font-bold md:text-4xl" style={{ color: 'hsl(var(--silver))' }}>
            {tr(TEXT.title, language)}
          </h2>
          <p className="text-lg" style={{ color: 'hsl(var(--silver) / 0.7)' }}>{tr(TEXT.subtitle, language)}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-teal))] focus-visible:ring-offset-4 focus-visible:ring-offset-[hsl(var(--bg-section))]"
                aria-label={`${tr(TEXT.visit, language)} ${p.name} (${tr(TEXT.newTab, language)})`}
              >
                {/* browser frame */}
                <div
                  className="overflow-hidden rounded-2xl transition-all duration-500 group-hover:-translate-y-1"
                  style={{ background: 'hsl(var(--bg-card))', border: '1px solid hsl(0 0% 88% / 0.1)', boxShadow: '0 30px 60px -30px #000' }}
                >
                  <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: '1px solid hsl(0 0% 88% / 0.08)' }}>
                    <span className="flex gap-1.5" aria-hidden="true">
                      <i className="h-2.5 w-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                      <i className="h-2.5 w-2.5 rounded-full" style={{ background: '#febc2e' }} />
                      <i className="h-2.5 w-2.5 rounded-full" style={{ background: '#28c840' }} />
                    </span>
                    <span
                      className="flex flex-1 items-center justify-center gap-1.5 truncate rounded-md px-3 py-1 font-mono text-xs"
                      style={{ background: 'hsl(var(--bg-dark))', color: 'hsl(var(--silver) / 0.7)' }}
                    >
                      <span aria-hidden="true">🔒</span> {p.host}
                    </span>
                    <ArrowUpRight size={16} style={{ color: 'hsl(var(--silver) / 0.5)' }} className="transition-colors group-hover:text-[hsl(var(--accent-teal))]" aria-hidden="true" />
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={p.image}
                      alt={`Page d'accueil du site ${p.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: 'hsl(var(--bg-dark) / 0.45)' }}
                    >
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                        style={{ background: 'hsl(var(--accent-teal))', color: 'hsl(var(--bg-dark))' }}
                      >
                        {tr(TEXT.visit, language)}
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>

                {/* details */}
                <div className="mt-6 px-1">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full px-3 py-1 font-semibold" style={{ background: 'hsl(var(--accent-teal) / 0.14)', color: 'hsl(var(--accent-teal))' }}>
                      {tr(p.category, language)}
                    </span>
                    <span className="inline-flex items-center gap-1" style={{ color: 'hsl(var(--silver) / 0.6)' }}>
                      <MapPin size={13} aria-hidden="true" />
                      {tr(p.place, language)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold" style={{ color: 'hsl(var(--silver))' }}>{p.name}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: 'hsl(var(--silver) / 0.7)' }}>{tr(p.description, language)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5" style={{ color: 'hsl(var(--accent-teal))' }}>
                    {tr(TEXT.visit, language)} · {p.host}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
