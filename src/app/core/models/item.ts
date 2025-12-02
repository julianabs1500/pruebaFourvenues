export type ItemType = 'movie' | 'game';

export interface RawAsset {
  _id: string;
  name: string;
  url: string;
  category: string[];
}

export interface Item {
  id: string;
  sourceId: string;
  name: string;
  image: string;
  categories: string[];
  type: ItemType;
}


export interface Profile {
  id: number;
  name: string;
  favorites: Item[];
  completed: string[];
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
  origin?: { name: string; url: string };
  location?: { name: string; url: string };
  image?: string;
  episode?: string[];
  url?: string;
  created?: string;
}
