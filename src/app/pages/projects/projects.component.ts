import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../services/consultation.service';
import { LightboxModalComponent } from '../../shared/components/lightbox-modal/lightbox-modal.component';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';
import { SHOWCASE_PROJECTS } from '../../shared/data/projects.data';
import { ProjectCategory, ProjectShowcaseItem } from '../../shared/models/enquiry.model';

export type FilterCategory = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, LightboxModalComponent, ConsultationCtaComponent],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  readonly allProjects = SHOWCASE_PROJECTS;
  readonly activeCategory = signal<FilterCategory>('All');
  readonly selectedItem = signal<ProjectShowcaseItem | null>(null);

  readonly filterTabs: { id: FilterCategory; label: string }[] = [
    { id: 'All', label: 'All Spaces' },
    { id: 'Residential', label: 'Luxury Villas' },
    { id: 'Healthcare', label: 'Healthcare' },
    { id: 'Legal', label: 'Law Offices' },
    { id: 'Financial', label: 'CA Offices' },
    { id: 'Hospitality', label: 'Hospitality' },
    { id: 'Corporate', label: 'Corporate' },
  ];

  readonly filteredProjects = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') return this.allProjects;
    return this.allProjects.filter((p) => p.category === cat);
  });

  constructor(public consultationService: ConsultationService) {}

  setCategory(cat: FilterCategory) {
    this.activeCategory.set(cat);
  }

  openLightbox(item: ProjectShowcaseItem) {
    this.selectedItem.set(item);
  }

  closeLightbox() {
    this.selectedItem.set(null);
  }
}
