import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-ca-financial-offices',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './ca-financial-offices.component.html',
})
export class CaFinancialOfficesComponent {
  activeFaq = signal<number | null>(0);

  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('CA & Financial Offices');
  }

  toggleFaq(index: number) {
    this.activeFaq.update((current) => (current === index ? null : index));
  }
}
