import React, { Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getPrinters } from '../services/products';
import { ProductRecord } from '../types/printer';
import { BRAND_CONFIG } from '../config/brand';
import SEO from '../components/SEO';
import { SectionTitle } from '../components/ui/SectionTitle';
import { GlassCard } from '../components/ui/GlassCard';
import { TechBadge } from '../components/ui/TechBadge';
import { Button } from '../components/ui/Button';
import { MotionSection } from '../components/ui/MotionSection';
import Skeleton from '../components/ui/Skeleton';

const ModelViewer3D = React.lazy(() => import('../components/ModelViewer3D'));

export const Products: React.FC = () => {
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getPrinters();
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const filteredProducts =
    selectedCategory === 'All' ? products : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-16">
      <SEO
        title="Products | CoreDock Lab"
        description="Explore CoreDock Lab industrial manufacturing machines, starting with the APEX 300 industrial CoreXY 3D printer."
      />

      <SectionTitle
        title="Machine Portfolio"
        tagline="Products"
        subtitle="CoreDock Lab builds industrial manufacturing systems designed for professional prototyping, engineering, and production."
      />

      {/* Category filter shown automatically when multiple product categories are present */}
      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-outfit uppercase tracking-wider border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-primary/10 border-brand-primary text-brand-primary'
                  : 'border-border-primary text-text-secondary hover:text-text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Active Announced Products */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton height={320} />
        </div>
      ) : (
        <MotionSection className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {filteredProducts.map((product) => (
            <GlassCard key={product.id} className="lg:col-span-8 flex flex-col justify-between space-y-6 h-full">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  {product.glbUrl ? (
                    <Suspense fallback={<Skeleton height={260} className="w-full" />}>
                      <ModelViewer3D
                        glbUrl={product.glbUrl}
                        posterImage={product.heroMedia.posterImage}
                        alt={`${product.name} interactive 3D view`}
                        compact
                      />
                    </Suspense>
                  ) : (
                    <div className="aspect-[4/3] rounded border border-border-primary/70 bg-bg-base/60 overflow-hidden flex items-center justify-center">
                      <img
                        src={product.heroMedia.posterImage}
                        alt={`${product.name} — ${product.tagline}`}
                        className="w-full h-full object-contain p-3"
                      />
                    </div>
                  )}
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <TechBadge variant="primary">{product.releaseStatus}</TechBadge>
                    <span className="text-[11px] font-mono text-text-muted">{product.category}</span>
                  </div>

                  <div>
                    <h2 className="font-outfit font-bold text-2xl text-text-primary">{product.name}</h2>
                    <p className="text-xs font-outfit text-brand-primary uppercase tracking-wider mt-0.5">
                      {product.tagline}
                    </p>
                  </div>

                  <p className="text-xs text-text-secondary leading-relaxed">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 bg-bg-base/40 border border-border-primary/60 rounded p-3 text-xs">
                    <div>
                      <span className="text-[9px] font-outfit text-text-muted uppercase block">Build Volume</span>
                      <span className="font-mono font-semibold text-text-primary">{product.specs.buildVolume}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-outfit text-text-muted uppercase block">Nozzle / Bed</span>
                      <span className="font-mono font-semibold text-text-primary">300°C / 100°C</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to={`/products/${product.slug}`}>
                  <Button variant="primary" size="sm">
                    <span>Discover {product.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
                <Link to={product.quoteCta.to}>
                  <Button variant="outline" size="sm">
                    {product.quoteCta.label}
                  </Button>
                </Link>
              </div>
            </GlassCard>
          ))}

          {/* Future Machines Planned */}
          <GlassCard dashed className="lg:col-span-4 space-y-6 h-full">
            <div className="space-y-4">
              <TechBadge variant="outline">More Machines Planned</TechBadge>
              <h3 className="font-outfit font-bold text-lg text-text-primary">
                Future Machine Directions
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Additional machine categories are planned as CoreDock Lab expands beyond APEX 300. Specifications and availability will be published only when models are finalized.
              </p>
              <ul className="space-y-2.5 text-xs text-text-secondary">
                {BRAND_CONFIG.futureDirections.map((dir) => (
                  <li key={dir.id} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-text-muted flex-shrink-0 mt-0.5" />
                    <span>{dir.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/contact?type=consultation" className="group/link text-xs font-outfit font-semibold text-brand-primary hover:underline inline-flex items-center gap-1">
              <span>Request future product updates</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </GlassCard>
        </MotionSection>
      )}
    </div>
  );
};

export default Products;
