import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../services/consultation.service';
import { ConsultationCtaComponent } from '../../shared/components/consultation-cta/consultation-cta.component';

@Component({
  selector: 'app-advocates',
  standalone: true,
  imports: [CommonModule, ConsultationCtaComponent],
  templateUrl: './advocates.component.html',
})
export class AdvocatesComponent {
  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal("Advocate's Chamber / Law Office");
  }
}
