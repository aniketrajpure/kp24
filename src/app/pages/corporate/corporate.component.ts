import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-corporate',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './corporate.component.html',
})
export class CorporateComponent {
  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Corporate Office / Workplace');
  }
}
