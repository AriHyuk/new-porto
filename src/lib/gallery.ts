import type { Project } from '@/types';

export interface GalleryExhibit {
  id: string;
  code: string;
  shortProjectLabel: string;
  caption: string;
  imageUrl: string;
  imageIndex: number;
  aspectRatio: number;
  accentColor: string;
  project: Project;
}

const EXHIBIT_META_BY_URL: Record<string, { aspectRatio: number; caption: string }> = {
  '/projects/diklat-bsn.webp': {
    aspectRatio: 1024 / 500,
    caption: 'Public Training Portal Overview',
  },
  '/projects/labshare.webp': {
    aspectRatio: 1200 / 900,
    caption: 'Marketplace Landing & Overview',
  },
  '/projects/labshare-catalog.webp': {
    aspectRatio: 1200 / 670,
    caption: 'Multi-Vendor Product Catalog',
  },
  '/projects/labshare-dashboard.webp': {
    aspectRatio: 1200 / 670,
    caption: 'Vendor & Installment Dashboard',
  },
  '/projects/fpc.webp': {
    aspectRatio: 1200 / 900,
    caption: 'Corporate & Outsourcing Portal',
  },
  '/projects/fpc-careers.webp': {
    aspectRatio: 1200 / 670,
    caption: 'Recruitment & Careers Hub',
  },
  '/projects/fpc-services.webp': {
    aspectRatio: 1200 / 670,
    caption: 'Business Services Showcase',
  },
};

const ACCENT_BY_SLUG: Record<string, string> = {
  'diklat-bsn': '#2B5CE6',
  'labshare-unpam': '#10B981',
  'fajar-putra-cikande': '#FF4D00',
};

const SHORT_LABEL_BY_SLUG: Record<string, string> = {
  'diklat-bsn': 'Diklat BSN',
  'labshare-unpam': 'LabShare',
  'fajar-putra-cikande': 'Fajar Putra',
};

export function getProjectShortLabel(project: Project): string {
  return SHORT_LABEL_BY_SLUG[project.slug] || project.title;
}

export function buildGalleryExhibits(projects: Project[]): GalleryExhibit[] {
  const exhibits: GalleryExhibit[] = [];

  for (const project of projects) {
    const images = [project.image_url, ...(project.additional_images || [])].filter(
      (url): url is string => Boolean(url)
    );
    const accentColor = ACCENT_BY_SLUG[project.slug] || '#2B5CE6';
    const shortProjectLabel = getProjectShortLabel(project);

    images.forEach((imageUrl, imageIndex) => {
      const meta = EXHIBIT_META_BY_URL[imageUrl];
      const exhibitNumber = exhibits.length + 1;
      exhibits.push({
        id: `${project.slug}-${imageIndex}`,
        code: `EX-${String(exhibitNumber).padStart(2, '0')}`,
        shortProjectLabel,
        caption: meta?.caption || (imageIndex === 0 ? 'Main Overview' : `Screen ${imageIndex + 1}`),
        imageUrl,
        imageIndex,
        aspectRatio: meta?.aspectRatio || 16 / 10,
        accentColor,
        project,
      });
    });
  }

  return exhibits;
}
