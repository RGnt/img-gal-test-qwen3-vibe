// src/types.ts
export interface Image {
  imagePath: string;
  caption: string;
  tags: string[];
  rating: string;
}

export type FilterState = {
  search: string;
  tags: string[];
  excludedTags: string[];
  rating: string;
};