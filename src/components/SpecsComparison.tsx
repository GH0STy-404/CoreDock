import React from 'react';
import { Link } from 'react-router-dom';
import { ProductRecord } from '../types/printer';
import { Button } from './ui/Button';

interface SpecsComparisonProps {
  printers: ProductRecord[];
}

export const SpecsComparison: React.FC<SpecsComparisonProps> = ({ printers }) => {
  return (
    <div className="w-full overflow-x-auto pb-4">
      <table className="w-full text-left border-collapse min-w-[680px]">
        <thead>
          <tr className="border-b border-border-primary">
            <th className="py-4 px-4 font-outfit text-xs uppercase tracking-wider text-text-muted w-1/4">
              Specification
            </th>
            {printers.map((p) => (
              <th key={p.id} className="py-4 px-4 font-outfit text-sm font-bold text-text-primary">
                <div className="flex flex-col gap-1">
                  <span>{p.name}</span>
                  <span className="text-xs font-mono text-brand-primary">{p.releaseStatus}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-primary/40 text-xs">
          <tr className="hover:bg-bg-surface/40 transition-colors">
            <td className="py-3.5 px-4 font-semibold text-text-secondary">Build Volume</td>
            {printers.map((p) => (
              <td key={p.id} className="py-3.5 px-4 font-mono text-text-primary">{p.specs.buildVolume}</td>
            ))}
          </tr>
          <tr className="hover:bg-bg-surface/40 transition-colors">
            <td className="py-3.5 px-4 font-semibold text-text-secondary">Max Nozzle Temp</td>
            {printers.map((p) => (
              <td key={p.id} className="py-3.5 px-4 font-mono text-text-primary">{p.specs.maxNozzleTemp}</td>
            ))}
          </tr>
          <tr className="hover:bg-bg-surface/40 transition-colors">
            <td className="py-3.5 px-4 font-semibold text-text-secondary">Max Bed Temp</td>
            {printers.map((p) => (
              <td key={p.id} className="py-3.5 px-4 font-mono text-text-primary">{p.specs.maxBedTemp}</td>
            ))}
          </tr>
          <tr className="hover:bg-bg-surface/40 transition-colors">
            <td className="py-3.5 px-4 font-semibold text-text-secondary">Motion System</td>
            {printers.map((p) => (
              <td key={p.id} className="py-3.5 px-4 font-mono text-text-primary">{p.specs.motionSystem}</td>
            ))}
          </tr>
          <tr className="hover:bg-bg-surface/40 transition-colors">
            <td className="py-3.5 px-4 font-semibold text-text-secondary">Target Materials</td>
            {printers.map((p) => (
              <td key={p.id} className="py-3.5 px-4">
                <div className="flex flex-wrap gap-1">
                  {p.materialCompatibility.slice(0, 5).map((mat) => (
                    <span
                      key={mat}
                      className="px-1.5 py-0.5 rounded bg-bg-surface border border-border-primary text-[9px] text-text-secondary"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>
          <tr>
            <td className="py-5 px-4"></td>
            {printers.map((p) => (
              <td key={p.id} className="py-5 px-4">
                <Link to={`/products/${p.slug}`}>
                  <Button variant="outline" size="sm" className="w-full text-[11px] py-2">
                    View Details
                  </Button>
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SpecsComparison;
