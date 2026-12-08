import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { UiService } from 'src/app/services/ui.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast-region" role="status" aria-live="polite">
      @if (message) {
        <div class="toast">{{ message }}</div>
      }
    </div>
  `,
  styles: [`
    .toast-region { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 3500; pointer-events: none; }
    .toast {
      max-width: min(92vw, 460px);
      padding: 12px 18px;
      font-weight: 600;
      color: var(--paper);
      background: var(--ink);
      border: 2px solid var(--ink);
      border-radius: 14px;
      box-shadow: 4px 4px 0 var(--pop);
      animation: in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both;
      text-align: center;
    }
    @keyframes in { from { opacity: 0; transform: translateY(12px); } }
  `],
  standalone: false,
})
export class ToastComponent implements OnDestroy {
  message = '';
  private timer?: ReturnType<typeof setTimeout>;
  private sub: Subscription;

  constructor(ui: UiService) {
    this.sub = ui.toast$.subscribe(msg => {
      this.message = '';
      if (this.timer) clearTimeout(this.timer);
      setTimeout(() => {
        this.message = msg;
        this.timer = setTimeout(() => (this.message = ''), 3600);
      }, 30);
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    if (this.timer) clearTimeout(this.timer);
  }
}
