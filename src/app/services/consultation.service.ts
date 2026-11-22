import { Injectable, signal } from '@angular/core';
import { ConsultationEnquiry, SpaceType } from '../shared/models/enquiry.model';
import { EMAIL_CONFIG, isWeb3FormsConfigured } from '../core/config/email.config';

export interface EnquirySubmissionResult {
  success: boolean;
  emailDelivered: boolean;
  emailConfigured: boolean;
  emailStatusMessage?: string;
  whatsappUrl: string;
  enquiryId: string;
}

@Injectable({
  providedIn: 'root',
})
export class ConsultationService {
  readonly isModalOpen = signal(false);
  readonly selectedSpaceType = signal<SpaceType>('Villas & Executive Residences');
  readonly enquiries = signal<ConsultationEnquiry[]>(this.loadStoredEnquiries());
  readonly submissionSuccess = signal(false);

  private readonly STORAGE_KEY = 'kp24_consultation_enquiries';

  constructor() {}

  openModal(preselectedSpace?: SpaceType) {
    if (preselectedSpace) {
      this.selectedSpaceType.set(preselectedSpace);
    }
    this.submissionSuccess.set(false);
    this.isModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.isModalOpen.set(false);
    document.body.style.overflow = 'auto';
  }

  async submitEnquiry(
    enquiry: Omit<ConsultationEnquiry, 'id' | 'submittedAt' | 'status'>,
    honeypot = ''
  ): Promise<EnquirySubmissionResult> {
    const id = 'KP-' + Date.now().toString(36).toUpperCase();
    const submittedDate = new Date();
    const newEnquiry: ConsultationEnquiry = {
      ...enquiry,
      id,
      submittedAt: submittedDate,
      status: 'pending',
    };

    const currentList = [newEnquiry, ...this.enquiries()];
    this.enquiries.set(currentList);
    this.saveStoredEnquiries(currentList);

    const textMsg = encodeURIComponent(
      `Hello KP24 Interior (Satish),\n\nI have requested a callback through your website.\n\n` +
        `• Name: ${newEnquiry.fullName}\n` +
        `• Phone: ${newEnquiry.phone}\n` +
        `• Space: ${newEnquiry.spaceType}\n` +
        `• Location: ${newEnquiry.projectLocation}\n` +
        `• Note: ${newEnquiry.projectRequirements || 'Callback requested'}\n\n` +
        `Ref ID: ${id}`
    );

    const whatsappUrl = `https://wa.me/917378925666?text=${textMsg}`;

    if (honeypot.trim().length > 0) {
      this.submissionSuccess.set(true);
      return {
        success: true,
        emailDelivered: false,
        emailConfigured: isWeb3FormsConfigured(),
        whatsappUrl,
        enquiryId: id,
      };
    }

    const emailConfigured = isWeb3FormsConfigured();
    const dispatchResult = emailConfigured
      ? await this.sendViaWeb3Forms(newEnquiry)
      : {
          delivered: false,
          message: 'Paste Web3Forms Access Key in src/app/core/config/email.config.ts',
        };

    this.submissionSuccess.set(true);

    return {
      success: true,
      emailDelivered: dispatchResult.delivered,
      emailConfigured,
      emailStatusMessage: dispatchResult.message,
      whatsappUrl,
      enquiryId: id,
    };
  }

  private async sendViaWeb3Forms(
    enquiry: ConsultationEnquiry
  ): Promise<{ delivered: boolean; message: string }> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const digitsOnly = enquiry.phone.replace(/\D/g, '');
      const clientWaNumber =
        digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;
      const quickReplyUrl = clientWaNumber
        ? `https://wa.me/${clientWaNumber}?text=${encodeURIComponent(
            `Hello ${enquiry.fullName}, this is Satish from KP24 Interior regarding your ${enquiry.spaceType} enquiry (${enquiry.id}).`
          )}`
        : 'N/A';

      const istTimestamp = new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      }).format(enquiry.submittedAt ?? new Date());

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: EMAIL_CONFIG.web3FormsAccessKey.trim(),
          subject: `New Callback Request [${enquiry.id}] — ${enquiry.fullName} (${enquiry.spaceType})`,
          from_name: EMAIL_CONFIG.senderName,
          name: enquiry.fullName,
          phone: enquiry.phone,
          space_type: enquiry.spaceType,
          city: enquiry.projectLocation,
          project_note: enquiry.projectRequirements || 'Callback requested',
          reference_id: enquiry.id ?? '',
          submitted_at_ist: istTimestamp,
          whatsapp_quick_reply: quickReplyUrl,
        }),
      });

      const data = await response.json();
      const ok = Boolean(response.status === 200 && data?.success);
      return {
        delivered: ok,
        message: ok ? 'Email delivered!' : String(data?.message || 'Web3Forms error'),
      };
    } catch (err) {
      console.warn('Web3Forms email dispatch failed:', err);
      return {
        delivered: false,
        message: 'Network error while sending email.',
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private loadStoredEnquiries(): ConsultationEnquiry[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveStoredEnquiries(items: ConsultationEnquiry[]) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }
}
