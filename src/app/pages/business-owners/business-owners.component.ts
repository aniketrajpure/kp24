import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-business-owners',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './business-owners.component.html',
})
export class BusinessOwnersComponent {
  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Luxury Home / Villa');
  }
}
