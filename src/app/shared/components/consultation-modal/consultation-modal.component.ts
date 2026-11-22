import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsultationService, EnquirySubmissionResult } from '../../../services/consultation.service';
import { SpaceType, ContactMethod } from '../../models/enquiry.model';

@Component({
  selector: 'app-consultation-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultation-modal.component.html',
})
export class ConsultationModalComponent {
  fullName = signal('');
  phone = signal('');
  email = signal('');
  projectLocation = signal('');
  approxBudget = signal('₹15L - ₹30L');
  preferredContactMethod = signal<ContactMethod>('Phone Call');
  projectRequirements = signal('');
  botcheck = signal('');
  consent = signal(true);

  formErrors = signal<{ [key: string]: string }>({});
  isSubmitting = signal(false);
  submissionResult = signal<EnquirySubmissionResult | null>(null);

  readonly spaceTypes: { value: SpaceType; label: string; previewImg: string; caption: string }[] = [
    {
      value: 'Villas & Executive Residences',
      label: 'Villa / Home',
      previewImg: '/images/Villas/Villa-Hero.jpg',
      caption: 'Bespoke Villas & Private Residences',
    },
    {
      value: 'Healthcare & Clinics',
      label: 'Clinic',
      previewImg: '/images/Hospital/Hospital-Hero.jpg',
      caption: 'Serene Clinical & Wellness Spaces',
    },
    {
      value: 'Chambers & Law Offices',
      label: 'Law Office',
      previewImg: '/images/Law/Law-Hero.jpg',
      caption: 'Distinguished Legal Chambers',
    },
    {
      value: 'CA & Financial Offices',
      label: 'CA Office',
      previewImg: '/images/CA/CA-Hero.jpg',
      caption: 'Precision Financial & Advisory Suites',
    },
    {
      value: 'Hotels & Hospitality',
      label: 'Hotel',
      previewImg: '/images/Hotels/Hotels-Hero.jpg',
      caption: 'Boutique Hotels & Destination Dining',
    },
    {
      value: 'Corporate Workspaces',
      label: 'Corporate',
      previewImg: '/images/Corporate/Corporate-Hero.jpg',
      caption: 'Executive Headquarters & Workspaces',
    },
    {
      value: 'Other',
      label: 'Other',
      previewImg: '/images/Home/home-main-img.jpg',
      caption: 'Tailored Turnkey Interior Architecture',
    },
  ];

  get activeSpacePreview(): { previewImg: string; caption: string; label: string } {
    const found = this.spaceTypes.find((st) => this.isSpaceSelected(st.value));
    return found ?? this.spaceTypes[0];
  }

  readonly budgetRanges = [
    '₹8L - ₹15L',
    '₹15L - ₹30L',
    '₹30L - ₹60L',
    '₹60L - ₹1Cr+',
    'To be discussed after design concept',
  ];

  readonly contactMethods: { value: ContactMethod; label: string }[] = [
    { value: 'Phone Call', label: 'Phone Call' },
    { value: 'WhatsApp', label: 'WhatsApp' },
    { value: 'In-Person Meeting', label: 'In-Person' },
  ];

  selectSpace(space: SpaceType) {
    this.consultationService.selectedSpaceType.set(space);
  }

  isSpaceSelected(space: SpaceType): boolean {
    const selected = this.consultationService.selectedSpaceType();
    if (selected === space) {
      return true;
    }
    if (
      (space === 'Healthcare & Clinics' || space === 'Clinic / Healthcare') &&
      (selected === 'Healthcare & Clinics' || selected === 'Clinic / Healthcare')
    ) {
      return true;
    }
    if (
      (space === 'Chambers & Law Offices' || space === "Advocate's Chamber / Law Office") &&
      (selected === 'Chambers & Law Offices' || selected === "Advocate's Chamber / Law Office")
    ) {
      return true;
    }
    if (
      (space === 'Corporate Workspaces' || space === 'Corporate Office / Workplace') &&
      (selected === 'Corporate Workspaces' || selected === 'Corporate Office / Workplace')
    ) {
      return true;
    }
    if (
      (space === 'Villas & Executive Residences' || space === 'Luxury Home / Villa') &&
      (selected === 'Villas & Executive Residences' || selected === 'Luxury Home / Villa')
    ) {
      return true;
    }
    return false;
  }

  constructor(public consultationService: ConsultationService) {}

  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event?: Event) {
    if (this.consultationService.isModalOpen()) {
      if (event) {
        event.preventDefault();
      }
      this.close();
    }
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  validateForm(): boolean {
    const errors: { [key: string]: string } = {};

    if (!this.fullName().trim()) {
      errors['fullName'] = 'Please enter your name.';
    }

    const cleanPhone = this.phone().trim().replace(/[\s-]/g, '');
    if (!cleanPhone) {
      errors['phone'] = 'Please enter your phone number.';
    } else if (!/^[0-9+]{8,15}$/.test(cleanPhone)) {
      errors['phone'] = 'Please enter a valid phone number.';
    }

    if (!this.projectLocation().trim()) {
      errors['projectLocation'] = 'Please enter your city/location.';
    }

    this.formErrors.set(errors);
    return Object.keys(errors).length === 0;
  }

  async onSubmit() {
    if (!this.validateForm()) {
      return;
    }

    this.isSubmitting.set(true);

    try {
      const result = await this.consultationService.submitEnquiry(
        {
          fullName: this.fullName().trim(),
          phone: this.phone().trim(),
          email: this.email().trim() || undefined,
          spaceType: this.consultationService.selectedSpaceType(),
          projectLocation: this.projectLocation().trim(),
          approxBudget: this.approxBudget() || 'To be discussed',
          preferredContactMethod: this.preferredContactMethod() || 'Phone Call',
          projectRequirements: this.projectRequirements().trim(),
          consent: true,
        },
        this.botcheck()
      );

      this.submissionResult.set(result);
      this.resetFormFields();
    } catch (err) {
      console.error(err);
      this.formErrors.set({ general: 'Failed to process enquiry. Please try calling directly.' });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  resetFormFields() {
    this.fullName.set('');
    this.phone.set('');
    this.email.set('');
    this.projectLocation.set('');
    this.projectRequirements.set('');
    this.botcheck.set('');
    this.formErrors.set({});
  }

  close() {
    this.submissionResult.set(null);
    this.consultationService.closeModal();
  }
}
