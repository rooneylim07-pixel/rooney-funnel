export interface NavItem {
  label: string;
  href: string;
}

export interface ProblemCard {
  number: string;
  title: string;
  highlightText: string;
  iconName: string;
  description: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface Project {
  id: number;
  title: string;
  category: 'Landing Pages' | 'Websites' | 'Funnels';
  description: string;
  tags: string[];
  mockupColors: {
    from: string;
    to: string;
    accent: string;
  };
  details: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PartnerBrand {
  name: string;
  logoType: 'svg' | 'text';
}
