import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultationService } from '../../../services/consultation.service';
import { SpaceType } from '../../models/enquiry.model';

@Component({
  selector: 'app-consultation-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './consultation-cta.component.html',
})
export class ConsultationCtaComponent {
  @Input() title: string = 'Let us design your space.';
  @Input() subtitle: string = 'Thoughtfully planned interiors that look exceptional and work beautifully every day.';
  @Input() spaceTypeContext?: SpaceType;

  constructor(public consultationService: ConsultationService) {}

  openModal() {
    this.consultationService.openModal(this.spaceTypeContext);
  }
}
