import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'KP24 Interior | Architecture & Turnkey Execution for Professionals',
  },
  // Dedicated Sector Routes
  {
    path: 'sectors/healthcare-clinics',
    loadComponent: () => import('./pages/healthcare-clinics/healthcare-clinics.component').then((m) => m.HealthcareClinicsComponent),
    title: 'Healthcare & Clinic Interior Architecture | KP24 Interior',
  },
  {
    path: 'sectors/law-offices',
    loadComponent: () => import('./pages/law-offices/law-offices.component').then((m) => m.LawOfficesComponent),
    title: 'Chambers & Law Office Interior Design | KP24 Interior',
  },
  {
    path: 'sectors/ca-financial-offices',
    loadComponent: () => import('./pages/ca-financial-offices/ca-financial-offices.component').then((m) => m.CaFinancialOfficesComponent),
    title: 'CA & Financial Advisory Office Interiors | KP24 Interior',
  },
  {
    path: 'sectors/hotels-hospitality',
    loadComponent: () => import('./pages/hotels-hospitality/hotels-hospitality.component').then((m) => m.HotelsHospitalityComponent),
    title: 'Hotels & Luxury Hospitality Interior Architecture | KP24 Interior',
  },
  {
    path: 'sectors/luxury-villas',
    loadComponent: () => import('./pages/luxury-villas/luxury-villas.component').then((m) => m.LuxuryVillasComponent),
    title: 'Luxury Villas & Executive Residences | KP24 Interior',
  },
  {
    path: 'sectors/corporate-workspaces',
    loadComponent: () => import('./pages/corporate-workspaces/corporate-workspaces.component').then((m) => m.CorporateWorkspacesComponent),
    title: 'Corporate Workspaces & Headquarters | KP24 Interior',
  },

  // Legacy Redirects for Backward Compatibility
  {
    path: 'interiors-for-doctors',
    redirectTo: 'sectors/healthcare-clinics',
    pathMatch: 'full',
  },
  {
    path: 'interiors-for-advocates',
    redirectTo: 'sectors/law-offices',
    pathMatch: 'full',
  },
  {
    path: 'interiors-for-business-owners',
    redirectTo: 'sectors/luxury-villas',
    pathMatch: 'full',
  },
  {
    path: 'corporate-interiors',
    redirectTo: 'sectors/corporate-workspaces',
    pathMatch: 'full',
  },

  // Main Pages
  {
    path: 'projects',
    loadComponent: () => import('./pages/projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Visual Direction & Design Inspiration Gallery | KP24 Interior',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About KP24 Interior | Studio Philosophy & Leadership',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Book a Consultation | KP24 Interior',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
