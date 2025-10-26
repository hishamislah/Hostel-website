export type PropertyType = 'HOUSING' | 'COLIVING' | 'APARTMENT';

export type Address = {
  displayAddress: string;
};

export type Occupancy = {
  occupancyName: string;
  startingPrice: number;
  soldOut: boolean;
};

export type Feature = {
  name: string;
  enabled: boolean;
};

export type Facility = {
  name: string;
};

export type PropertyImage = {
  imageUrl: string;
};

export interface Property {
  residenceId: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  cityName: string;
  micromarketName: string;
  addressResponseDTO: Address;
  propertyEntityType: PropertyType;
  startingPrice: number;
  genderName: 'Male' | 'Female' | 'Unisex';
  latitude: number;
  longitude: number;
  images: PropertyImage[];
  residenceOccupancies: Occupancy[];
  features: Feature[];
  facilities: Facility[];
}

export interface City {
  name: string;
  id: string;
}

export interface User {
  firstName: string;
  lastName: string;
  mobile: string;
  password?: string;
}

export type SearchState = {
  selectedCity: City | null;
  propertyType: PropertyType | null;
  query: string;
};
