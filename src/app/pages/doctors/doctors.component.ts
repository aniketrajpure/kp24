import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './doctors.component.html',
})
export class DoctorsComponent {
  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal('Clinic / Healthcare');
  }
}
