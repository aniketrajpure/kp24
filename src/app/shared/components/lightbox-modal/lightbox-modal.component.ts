import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectShowcaseItem } from '../../models/enquiry.model';
import { ConsultationService } from '../../../services/consultation.service';

@Component({
  selector: 'app-lightbox-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox-modal.component.html',
})
export class LightboxModalComponent {
  @Input() item: ProjectShowcaseItem | null = null;
  @Output() close = new EventEmitter<void>();

  constructor(public consultationService: ConsultationService) {}

  onClose() {
    this.close.emit();
  }

  consultForThisSpace() {
    this.close.emit();
    this.consultationService.openModal();
  }
}
