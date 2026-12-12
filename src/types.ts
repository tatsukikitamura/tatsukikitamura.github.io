export type ArtworkCategory = 'flyer' | 'tshirt' | 'web' | 'other';

type ArtworkBase = {
  id: string;
  category: ArtworkCategory;
  link?: string;
};

/**
 * A titled card with a caption; an uncaptioned image shown on its own at its natural size; or an
 * uncaptioned embedded player (`embed` is the iframe URL, `alt` its title). Uncaptioned works never
 * show their date, so it is optional.
 */
export type Artwork =
  | (ArtworkBase & { title: string; description: string; date: string; image?: string })
  | (ArtworkBase & { image: string; alt: string; width: number; height: number; date?: string })
  | (ArtworkBase & { embed: string; alt: string; date?: string });

export type Project = {
  id: string;
  title: string;
  description: string;
  period: string;
  tags: string[];
  link: string;
  featured: boolean;
};
