import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  templateUrl: './page-contact.component.html',
  styleUrl: './page-contact.component.scss',
})
export class ContactComponent {
  formSubmitted = false;
  validateAttachment(event: Event) { const input = event.target as HTMLInputElement; input.setCustomValidity((input.files?.[0]?.size ?? 0) > 5 * 1024 * 1024 ? 'El archivo debe pesar como máximo 5 MB.' : ''); }

  submitContact(event: Event) {
    event.preventDefault();
    this.formSubmitted = true;
  }
}


