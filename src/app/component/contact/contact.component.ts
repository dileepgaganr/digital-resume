import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { FirestorageService } from 'src/app/services/firestorage.service';
import { UiService } from 'src/app/services/ui.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: false,
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  loading = false;
  error = false;
  attempted = false;
  private fs: FirestorageService = inject(FirestorageService);

  intents = [
    { id: 'role', label: 'I’m hiring for a role', icon: 'fa-solid fa-briefcase', starter: 'Hi Dileep — I’m hiring for a role that looks like a great fit: ' },
    { id: 'project', label: 'I have a project', icon: 'fa-solid fa-rocket', starter: 'Hi Dileep — I have a project I’d love your help with: ' },
    { id: 'hello', label: 'Just saying hi', icon: 'fa-solid fa-hand', starter: 'Hi Dileep — ' },
  ];
  selectedIntent = '';

  constructor(private fb: FormBuilder, public ui: UiService) {
    this.contactForm = this.fb.group({
      name: new FormControl('', [Validators.required]),
      contactEmail: new FormControl('', [Validators.required, Validators.email]),
      contactMessage: new FormControl('', [Validators.required, Validators.minLength(10)]),
    });
  }

  pickIntent(intent: { id: string; starter: string }): void {
    this.selectedIntent = intent.id;
    const ctrl = this.contactForm.get('contactMessage');
    const current: string = ctrl?.value ?? '';
    const isStarter = !current || this.intents.some(i => current === i.starter);
    if (isStarter) ctrl?.setValue(intent.starter);
    setTimeout(() => {
      const el = document.getElementById('contactMessage') as HTMLTextAreaElement | null;
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
  }

  invalid(name: string): boolean {
    const c = this.contactForm.get(name);
    return !!c && c.invalid && (c.touched || this.attempted);
  }

  submitForm(): void {
    this.attempted = true;
    if (!this.contactForm.valid) {
      const firstInvalid = ['name', 'contactEmail', 'contactMessage'].find(n => this.contactForm.get(n)?.invalid);
      const ids: Record<string, string> = { name: 'contactName', contactEmail: 'contactEmail', contactMessage: 'contactMessage' };
      if (firstInvalid) document.getElementById(ids[firstInvalid])?.focus();
      return;
    }
    this.loading = true;
    this.error = false;
    this.fs.updateContact(this.contactForm.value).subscribe({
      next: () => {
        this.submitted = true;
        this.loading = false;
        this.ui.confetti();
      },
      error: () => {
        this.loading = false;
        this.error = true;
      },
    });
  }
}
