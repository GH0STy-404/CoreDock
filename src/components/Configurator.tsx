import React from 'react';
import { Link } from 'react-router-dom';
import { ProductRecord } from '../types/printer';
import { Button } from './ui/Button';

interface ConfiguratorProps {
  printer: ProductRecord;
}

export const Configurator: React.FC<ConfiguratorProps> = ({ printer }) => {
  return (
    <div className="border border-border-primary rounded-lg bg-bg-surface/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <h3 className="font-outfit font-bold text-base text-text-primary">
          Request a Quote for {printer.name}
        </h3>
        <p className="text-xs text-text-secondary">
          Contact CoreDock Lab for standard configuration pricing, lead times, and technical consultation.
        </p>
      </div>
      <Link to={printer.quoteCta.to} className="flex-shrink-0">
        <Button variant="primary" size="sm">
          {printer.quoteCta.label}
        </Button>
      </Link>
    </div>
  );
};

export default Configurator;
