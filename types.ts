export type Step = 
  | 'HOME'
  | 'P1_ROOMS'
  | 'P1_ROOM_COUNT'
  | 'P1_ROOM_DETAILS'
  | 'P1_NEEDS'
  | 'P1_UNIT_TYPE'
  | 'P1_BRANDS'
  | 'P1_PRODUCT'
  | 'P1_SUMMARY';

export type ProductType = 'wall' | 'console' | 'ducted';

export interface Product {
  id: string;
  name: string;
  series: string; // Brand
  image: string;
  type: ProductType;
  priceStart: number;
  energyLabel: string;
  stars: number;
  features: string[];
  minSurface: number;
  maxSurface: number;
  dimensions?: string;
}

export interface RoomDetail {
  id: number | string;
  name: string;
  surface: number;
}

export interface FormData {
  // Phase 1
  rooms: '1' | 'multiple' | null;
  roomCount: number;
  roomDetails: RoomDetail[];
  need: 'heating' | 'cooling' | 'both' | null;
  unitType: 'wall' | 'console' | 'ducted' | null;
  selectedBrands: string[];
  selectedProduct: Product | null;
}