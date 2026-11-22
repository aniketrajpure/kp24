import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-luxury-villas',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './luxury-villas.component.html',
})
export class LuxuryVillasComponent {
  activeFaq = signal<number | null>(0);

  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Villas & Executive Residences');
  }

  toggleFaq(index: number) {
    this.activeFaq.update((current) => (current === index ? null : index));
  }
}
