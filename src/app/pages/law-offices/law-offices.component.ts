import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-law-offices',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './law-offices.component.html',
})
export class LawOfficesComponent {
  activeFaq = signal<number | null>(0);

  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Chambers & Law Offices');
  }

  toggleFaq(index: number) {
    this.activeFaq.update((current) => (current === index ? null : index));
  }
}
