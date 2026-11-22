export type SpaceType =
  | 'Healthcare & Clinics'
  | 'Chambers & Law Offices'
  | 'CA & Financial Offices'
  | 'Hotels & Hospitality'
  | 'Villas & Executive Residences'
  | 'Corporate Workspaces'
  | 'Clinic / Healthcare'
  | "Advocate's Chamber / Law Office"
  | 'Luxury Home / Villa'
  | 'Corporate Office / Workplace'
  | 'Commercial Showroom'
  | 'Other';

export type ContactMethod = 'Phone Call' | 'WhatsApp' | 'In-Person Meeting';

export interface ConsultationEnquiry {
  id?: string;
  fullName: string;
  phone: string;
  email?: string;
  spaceType: SpaceType;
  projectLocation: string;
  approxBudget?: string;
  preferredContactMethod: ContactMethod;
  projectRequirements: string;
  consent: boolean;
  submittedAt?: Date;
  status?: 'pending' | 'reviewed' | 'contacted';
}

export type ProjectCategory =
  | 'Healthcare'
  | 'Legal'
  | 'Financial'
  | 'Hospitality'
  | 'Residential'
  | 'Corporate';

export interface ProjectShowcaseItem {
  id: string;
  title: string;
  category: ProjectCategory;
  sectorLabel: string;
  locationSpec: string;
  description: string;
  materials: string[];
  imageUrl: string;
  aspectRatio?: string;
  highlightNote: string;
}
