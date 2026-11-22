import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-healthcare-clinics',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './healthcare-clinics.component.html',
})
export class HealthcareClinicsComponent {
  activeFaq = signal<number | null>(0);

  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Healthcare & Clinics');
  }

  toggleFaq(index: number) {
    this.activeFaq.update((current) => (current === index ? null : index));
  }
}
