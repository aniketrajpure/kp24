import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ConsultationService } from '../../../services/consultation.service';

export interface SectorLink {
  title: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  sectorsDropdownOpen = signal(false);
  mobileSectorsAccordionOpen = signal(true);

  // Clean, simple, professional list of sectors with minimal architectural line icons
  readonly sectors: SectorLink[] = [
    {
      title: 'Healthcare & Clinics',
      route: '/sectors/healthcare-clinics',
      icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    },
    {
      title: 'Advocates & Law Offices',
      route: '/sectors/law-offices',
      icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
    },
    {
      title: 'CA & Financial Offices',
      route: '/sectors/ca-financial-offices',
      icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z',
    },
    {
      title: 'Hotels & Hospitality',
      route: '/sectors/hotels-hospitality',
      icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
    },
    {
      title: 'Luxury Villas & Residences',
      route: '/sectors/luxury-villas',
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
      title: 'Corporate Workspaces',
      route: '/sectors/corporate-workspaces',
      icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    },
  ];

  constructor(
    private router: Router,
    public consultationService: ConsultationService
  ) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 30);
  }

  @HostListener('document:keydown.escape', [])
  onEscapePress() {
    this.closeDropdown();
    this.closeMobileMenu();
  }

  openDropdown() {
    this.sectorsDropdownOpen.set(true);
  }

  closeDropdown() {
    this.sectorsDropdownOpen.set(false);
  }

  toggleDropdown() {
    this.sectorsDropdownOpen.update((v) => !v);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update((v) => !v);
  }

  toggleMobileSectors() {
    this.mobileSectorsAccordionOpen.update((v) => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
    this.sectorsDropdownOpen.set(false);
  }

  openConsultationModal() {
    this.closeMobileMenu();
    this.consultationService.openModal();
  }
}
