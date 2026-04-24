export type FacingDirection = 'N' | 'E' | 'W' | 'S';
export type PropertyType = 'Villa' | 'Apartment' | 'Plot';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  facing: FacingDirection;
  city: string;
  area: string;
  price: string;
  priceLabel: string;
  description: string;
  features: string[];
  image: string;
  vastuScore: number;
  possession: string;
  rera: string;
  isFeatured?: boolean;
  lat?: number;
  lng?: number;
}

export interface DirectionData {
  id: FacingDirection;
  name: string;
  architecturalStyle: string;
  image: string;
  benefits: string[];
  idealBuyerProfile: string;
  description: string;
}
