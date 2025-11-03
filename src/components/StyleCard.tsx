import { Card } from '@shopify/shop-minis-react';
import { StyleType } from '../types';

interface StyleCardProps {
  id: StyleType;
  name: string;
  description: string;
  imageUrl: string;
  onSelect: (style: StyleType) => void;
}

export function StyleCard({ id, name, description, imageUrl, onSelect }: StyleCardProps) {
  return (
    <Card
      onClick={() => onSelect(id)}
      className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden relative"
      style={{ minHeight: '200px' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7)',
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col items-center justify-center text-center h-full">
        <h3 className="text-2xl font-bold mb-2 text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
          {name}
        </h3>
        <p className="text-sm text-white" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
          {description}
        </p>
      </div>
    </Card>
  );
}
