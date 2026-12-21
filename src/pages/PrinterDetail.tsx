import React, { Suspense, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { getPrinterById } from '../services/products';
import { ProductRecord } from '../types/printer';
import { getDownloadsForPrinter } from '../services/downloads';
import { Download as DownloadType } from '../types/download';
import SEO from '../components/SEO';
import { Button } from '../components/ui/Button';
import { TechBadge } from '../components/ui/TechBadge';
import { MetricCard } from '../components/ui/MetricCard';
import Skeleton from '../components/ui/Skeleton';

const ModelViewer3D = React.lazy(() => import('../components/ModelViewer3D'));

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<ProductRecord | null>(null);
  const [downloads, setDownloads] = useState<DownloadType[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    const fetchProductDetails = async () => {
      const targetId = id || 'apex-300';
      try {
        const record = await getPrinterById(targetId);
        setProduct(record);
        if (record) {
          setActiveImage(record.heroMedia.posterImage);
          const files = await getDownloadsForPrinter(record.id);
          setDownloads(files);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-8 py-6">
        <Skeleton height={40} className="w-1/4" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton height={320} />
          <Skeleton height={320} />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center py-12 space-y-6">
        <h2 className="font-outfit text-lg font-bold uppercase text-text-primary">
          Product Not Found
        </h2>
        <p className="text-text-secondary text-xs max-w-sm">
          The requested machine record could not be found in the CoreDock Lab catalog.
        </p>
        <Link to="/products">
          <Button variant="outline">Back to Products</Button>
        </Link>
      </div>
    );
  }

  const galleryImages = [product.heroMedia.posterImage, product.heroMedia.detailImage].filter(
    (img): img is string => Boolean(img)
  );

  const specRows = [
    { label: 'Technology', value: product.specs.technology },
    { label: 'Motion Architecture', value: product.specs.motionSystem },
    { label: 'Frame & Body', value: product.specs.frameAndBody },
    { label: 'Z-Axis & Extrusion', value: product.specs.zAxisAndExtrusion },
    { label: 'Build Volume (X × Y × Z)', value: product.specs.buildVolume },
    { label: 'Max Nozzle Temperature', value: product.specs.maxNozzleTemp },
    { label: 'Max Heated Bed Temperature', value: product.specs.maxBedTemp },
    { label: 'Enclosure & Lighting', value: product.specs.enclosure },
    { label: 'Bed Leveling', value: product.specs.bedLeveling },
    { label: 'Filament Sensor', value: product.specs.filamentSensor },
    { label: 'Air Filtration', value: product.specs.airFiltration },
    { label: 'Print Speed & Acceleration', value: product.specs.printSpeed },
    { label: 'Layer Height', value: product.specs.layerHeight },
    { label: 'Dimensions & Weight', value: product.specs.dimensionsAndWeight },
    { label: 'Power & Connectivity', value: product.specs.powerAndConnectivity },
    { label: 'Slicer & Standard Nozzle', value: product.specs.slicerAndNozzle }
  ];

  return (
    <div className="space-y-16">
      <SEO
        title={`${product.name} | ${product.tagline}`}
        description={product.description}
        ogType="product"
      />

      {/* 1. PRODUCT HERO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            <TechBadge variant="primary">{product.releaseStatus}</TechBadge>
            <TechBadge variant="outline">{product.category}</TechBadge>
          </div>

          <div>
            <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
              {product.name}
            </h1>
            <p className="text-sm font-outfit text-brand-primary uppercase tracking-wider mt-1">
              {product.tagline}
            </p>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Verified Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border-primary/60">
            <MetricCard label="Build Volume" value="300×300×350" unit="mm" />
            <MetricCard label="Nozzle Max" value="300°C" accent />
            <MetricCard label="Bed Max" value="100°C" />
            <MetricCard label="Kinematics" value="CoreXY" accent />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to={product.quoteCta.to}>
              <Button variant="primary" glow>
                <span>{product.quoteCta.label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </Link>
            <a href="#spec-sheet">
              <Button variant="outline">Technical Specifications</Button>
            </a>
          </div>
        </div>

        {/* Product Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/3] rounded-lg border border-border-glass bg-bg-surface/60 overflow-hidden flex items-center justify-center">
            <img
              src={activeImage || product.heroMedia.posterImage}
              alt={`${product.name} studio view`}
              className="w-full h-full object-contain p-4"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex gap-3">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-16 rounded border overflow-hidden bg-bg-surface/50 cursor-pointer transition-colors ${
                    activeImage === imgUrl
                      ? 'border-brand-primary'
                      : 'border-border-primary hover:border-text-secondary'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. INTERACTIVE 3D VIEWER */}
      {product.glbUrl && (
        <section className="space-y-6 pt-10 border-t border-border-primary/60">
          <div>
            <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
              3D CAD Model
            </span>
            <h2 className="font-outfit text-2xl font-bold text-text-primary">
              Inspect {product.name} in 3D
            </h2>
          </div>

          <Suspense fallback={<Skeleton height={420} className="w-full" />}>
            <ModelViewer3D
              glbUrl={product.glbUrl}
              posterImage={product.heroMedia.posterImage}
              alt={`${product.name} interactive 3D viewer`}
            />
          </Suspense>
        </section>
      )}

      {/* 3. CONFIRMED HARDWARE FEATURES & TARGET MATERIALS */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-border-primary/60">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-outfit text-xl font-bold text-text-primary">
            Confirmed Hardware Architecture
          </h2>
          <ul className="space-y-2.5">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 border border-border-primary rounded-lg bg-bg-surface/30 p-6 space-y-4">
          <h3 className="font-outfit text-base font-bold text-text-primary">
            Target Material Grades
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed">
            Supported polymer families within the 300°C nozzle and 100°C bed envelope. Composite grades require an abrasion-resistant nozzle.
          </p>
          <div className="flex flex-wrap gap-2">
            {product.materialCompatibility.map((mat) => (
              <span
                key={mat}
                className="px-2.5 py-1 rounded border border-border-primary bg-bg-base text-[11px] font-mono text-text-primary"
              >
                {mat}
              </span>
            ))}
          </div>
          <Link to="/materials" className="text-xs font-outfit font-semibold text-brand-primary hover:underline inline-flex items-center gap-1 pt-2">
            <span>View Material Compatibility Matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 4. SPECIFICATION TABLE */}
      <section id="spec-sheet" className="space-y-6 pt-10 border-t border-border-primary/60 scroll-mt-20">
        <div>
          <span className="font-outfit text-xs font-semibold tracking-wide text-brand-primary uppercase block mb-1">
            Source of Truth
          </span>
          <h2 className="font-outfit text-2xl font-bold text-text-primary">
            Technical Specifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border border-border-primary/70 rounded-lg bg-bg-surface/30 p-6">
          <div className="divide-y divide-border-primary/40">
            {specRows.slice(0, 8).map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-3 text-xs">
                <span className="font-medium text-text-secondary">{row.label}</span>
                <span className="font-mono text-text-primary text-right">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="divide-y divide-border-primary/40 border-t md:border-t-0 md:border-l border-border-primary/40 md:pl-10">
            {specRows.slice(8).map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-3 text-xs">
                <span className="font-medium text-text-secondary">{row.label}</span>
                <span className="font-mono text-text-primary text-right">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESOURCES & DOWNLOADS */}
      <section id="downloads-section" className="space-y-6 pt-10 border-t border-border-primary/60">
        <h2 className="font-outfit text-xl font-bold text-text-primary">
          Documentation &amp; Resources
        </h2>

        {downloads.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {downloads.map((file) => (
              <div
                key={file.id}
                className="flex justify-between items-center p-4 border border-border-primary bg-bg-surface/30 rounded"
              >
                <div>
                  <div className="text-xs font-semibold text-text-primary font-outfit uppercase flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-brand-primary" />
                    <span>{file.name}</span>
                  </div>
                  <p className="text-[11px] text-text-secondary mt-1">{file.description}</p>
                </div>
                <a
                  href={file.fileUrl}
                  download
                  className="px-3 py-1.5 rounded bg-bg-surface border border-border-primary text-xs text-text-primary hover:border-brand-primary"
                >
                  Download
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-border-primary/70 rounded-lg bg-bg-surface/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-outfit font-semibold text-text-primary">
                Datasheet, footprint drawing &amp; slicer profiles
              </div>
              <p className="text-xs text-text-secondary">
                Verified technical documentation packages are being finalized and will be published upon sign-off. Contact our team for current engineering details.
              </p>
            </div>
            <Link to="/contact?product=apex-300&type=consultation" className="flex-shrink-0">
              <Button variant="outline" size="sm">
                Request Technical Info
              </Button>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductDetail;
