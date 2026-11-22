import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsultationService, EnquirySubmissionResult } from '../../services/consultation.service';
import { SpaceType, ContactMethod } from '../../shared/models/enquiry.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  fullName = signal('');
  phone = signal('');
  email = signal('');
  selectedSpace = signal<SpaceType>('Villas & Executive Residences');
  projectLocation = signal('');
  approxBudget = signal('₹15L - ₹30L');
  preferredContactMethod = signal<ContactMethod>('Phone Call');
  projectRequirements = signal('');
  botcheck = signal('');
  consent = signal(true);

  formErrors = signal<{ [key: string]: string }>({});
  isSubmitting = signal(false);
  submissionSuccess = signal<EnquirySubmissionResult | null>(null);

  readonly spaceTypes: SpaceType[] = [
    'Villas & Executive Residences',
    'Healthcare & Clinics',
    'Chambers & Law Offices',
    'CA & Financial Offices',
    'Hotels & Hospitality',
    'Corporate Workspaces',
    'Other',
  ];

  readonly spaceOptions: { value: SpaceType; label: string; previewImg: string; caption: string }[] = [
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

  get activeSpacePreview() {
    return this.spaceOptions.find((o) => o.value === this.selectedSpace()) ?? this.spaceOptions[0];
  }

  readonly budgetRanges = [
    '₹8L - ₹15L',
    '₹15L - ₹30L',
    '₹30L - ₹60L',
    '₹60L - ₹1Cr+',
    'To be discussed after design concept',
  ];

  readonly contactMethods: ContactMethod[] = ['Phone Call', 'WhatsApp', 'In-Person Meeting'];

  constructor(public consultationService: ConsultationService) {}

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
    if (!this.validateForm()) return;

    this.isSubmitting.set(true);

    try {
      const res = await this.consultationService.submitEnquiry(
        {
          fullName: this.fullName().trim(),
          phone: this.phone().trim(),
          email: this.email().trim() || undefined,
          spaceType: this.selectedSpace(),
          projectLocation: this.projectLocation().trim(),
          approxBudget: this.approxBudget() || 'To be discussed',
          preferredContactMethod: this.preferredContactMethod() || 'Phone Call',
          projectRequirements: this.projectRequirements().trim(),
          consent: true,
        },
        this.botcheck()
      );

      this.submissionSuccess.set(res);
      this.fullName.set('');
      this.phone.set('');
      this.email.set('');
      this.projectLocation.set('');
      this.projectRequirements.set('');
      this.botcheck.set('');
      this.formErrors.set({});
    } catch (e) {
      this.formErrors.set({ general: 'Failed to submit enquiry. Please call or WhatsApp Satish directly.' });
    } finally {
      this.isSubmitting.set(false);
    }
  }

  resetSuccess() {
    this.submissionSuccess.set(null);
  }
}
