import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  templateUrl: './page-contact.component.html',
  styleUrl: './page-contact.component.scss',
})
export class ContactComponent {
  readonly isSubmitting = signal(false);
  readonly submissionState = signal<'idle' | 'success' | 'error'>('idle');
  private readonly endpoint = '/api/api.php?resource=contact';

  validateAttachment(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.setCustomValidity(file && file.size > 5 * 1024 * 1024 ? 'El archivo debe pesar 5 MB o menos.' : '');
  }

  async submitContact(event: Event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || this.isSubmitting() || !form.reportValidity()) return;

    this.isSubmitting.set(true);
    this.submissionState.set('idle');

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean } | null;
      if (!response.ok || result?.ok !== true) throw new Error('Contact request failed');

      this.submissionState.set('success');
      form.reset();
    } catch {
      this.submissionState.set('error');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}