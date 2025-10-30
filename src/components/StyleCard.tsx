import { Card } from '@shopify/shop-minis-react';
import { StyleType } from '../types';

interface StyleCardProps {
  id: StyleType;
  name: string;
  description: string;
  onSelect: (style: StyleType) => void;
}

export function StyleCard({ id, name, description, onSelect }: StyleCardProps) {
  return (
    <Card
      onClick={() => onSelect(id)}
      className="cursor-pointer hover:shadow-lg transition-shadow p-6 flex flex-col items-center text-center"
      style={{ minHeight: '180px' }}
    >
      <h3 className="text-xl font-semibold mb-2">{name}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </Card>
  );
}
