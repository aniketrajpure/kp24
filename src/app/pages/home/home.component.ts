import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultationService } from '../../services/consultation.service';
import { LightboxModalComponent } from '../../shared/components/lightbox-modal/lightbox-modal.component';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';
import { SHOWCASE_PROJECTS } from '../../shared/data/projects.data';
import { ProjectShowcaseItem } from '../../shared/models/enquiry.model';

export interface StudioCapability {
  index: string;
  phase: string;
  subtitle?: string;
  stageLabel?: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  objectPosition?: string;
  isUncroppedPortrait?: boolean;
  deliverables?: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, LightboxModalComponent, ConsultationCtaComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly showcaseItems = SHOWCASE_PROJECTS.slice(0, 6);
  readonly selectedLightboxItem = signal<ProjectShowcaseItem | null>(null);
  readonly activeCapabilityIndex = signal<number>(0);

  readonly capabilities: StudioCapability[] = [
    {
      index: '01',
      phase: 'Phase 01 • Blueprint',
      title: 'Space Architecture',
      description:
        'Every square foot is choreographed around human circulation, acoustic privacy, and natural window daylight before a single partition or cabinet is built.',
      imageUrl: '/images/Home/Space-Architecture.jpg',
    },
    {
      index: '02',
      phase: 'Phase 02 • Bespoke Craft',
      title: 'Artisanal Joinery',
      description:
        'Custom walnut desks, precision acoustic fluting, and zero-wire cabinetry crafted with seasoned hardwoods and satin brass hardware.',
      imageUrl: '/images/Home/Artisanal-Joinery.jpg',
    },
    {
      index: '03',
      phase: 'Phase 03 • Atmosphere',
      title: 'Lighting Design',
      description:
        'Layered 2700K–4000K chandeliers, sculptural sconces, and recessed architectural coves calibrated for glare-free warmth.',
      imageUrl: '/images/Home/Lighting-Design.jpg',
    },
    {
      index: '04',
      phase: 'Phase 04 • Full Handover',
      title: 'Turnkey Execution',
      description:
        'Single-point accountability from bare-shell civil & MEP preparation to bespoke installation and final white-glove styling — backed by an itemised BOQ.',
      imageUrl: '/images/Home/Turnkey-Execution.jpg',
    },
  ];

  constructor(public consultationService: ConsultationService) {}

  selectCapability(index: number) {
    this.activeCapabilityIndex.set(index);
  }

  prevCapability() {
    this.activeCapabilityIndex.update((i) => (i - 1 + this.capabilities.length) % this.capabilities.length);
  }

  nextCapability() {
    this.activeCapabilityIndex.update((i) => (i + 1) % this.capabilities.length);
  }

  openLightbox(item: ProjectShowcaseItem) {
    this.selectedLightboxItem.set(item);
  }

  closeLightbox() {
    this.selectedLightboxItem.set(null);
  }
}
