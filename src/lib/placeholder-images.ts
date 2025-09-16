import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  path: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
