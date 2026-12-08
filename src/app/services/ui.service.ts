import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Subject } from 'rxjs';

export type Theme = 'light' | 'dark';

/** Shared UI state: theme, chat panel, command palette, confetti, easter eggs. */
@Injectable({ providedIn: 'root' })
export class UiService {
  readonly theme$ = new BehaviorSubject<Theme>('light');
  readonly chatOpen$ = new BehaviorSubject<boolean>(false);
  readonly paletteOpen$ = new BehaviorSubject<boolean>(false);
  readonly summonBiker$ = new Subject<void>();
  readonly toast$ = new Subject<string>();

  readonly links = {
    linkedin: 'https://www.linkedin.com/in/dileepgaganr',
    github: 'https://github.com/dileepgaganr',
  };

  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      const current = document.documentElement.getAttribute('data-theme') as Theme | null;
      this.theme$.next(current === 'dark' ? 'dark' : 'light');
    }
  }

  get reducedMotion(): boolean {
    return this.isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  toggleTheme(): void {
    this.setTheme(this.theme$.value === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.theme$.next(theme);
    if (!this.isBrowser) return;
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#13121a' : '#fbf6ee');
    try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  }

  scrollTo(id: string): void {
    if (!this.isBrowser) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: this.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
  }

  openChat(): void { this.paletteOpen$.next(false); this.chatOpen$.next(true); }
  closeChat(): void { this.chatOpen$.next(false); }

  openPalette(): void { this.paletteOpen$.next(true); }
  closePalette(): void { this.paletteOpen$.next(false); }

  printResume(): void {
    if (!this.isBrowser) return;
    this.toast('Tip: choose “Save as PDF” in the print dialog');
    setTimeout(() => window.print(), 350);
  }

  async copy(text: string, label = 'Copied!'): Promise<void> {
    if (!this.isBrowser) return;
    try {
      await navigator.clipboard.writeText(text);
      this.toast(label);
    } catch {
      this.toast('Could not copy — long-press to copy instead');
    }
  }

  toast(message: string): void { this.toast$.next(message); }

  /** Lightweight, dependency-free confetti burst. */
  confetti(originX?: number, originY?: number): void {
    if (!this.isBrowser || this.reducedMotion) return;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, { position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '4000' });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }
    ctx.scale(dpr, dpr);

    const colors = ['#3355ff', '#ff6b3d', '#ffd23f', '#3ddc97', '#c9b8ff', '#ff9ec7'];
    const ox = originX ?? window.innerWidth / 2;
    const oy = originY ?? window.innerHeight / 3;
    const pieces = Array.from({ length: 140 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9;
      return {
        x: ox, y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 6,
        w: 6 + Math.random() * 7,
        h: 8 + Math.random() * 10,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.35,
        c: colors[(Math.random() * colors.length) | 0],
      };
    });

    const start = performance.now();
    const frame = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of pieces) {
        p.vy += 0.32;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.globalAlpha = Math.max(0, 1 - t / 2600);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.strokeStyle = '#15131c';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (t < 2600) requestAnimationFrame(frame);
      else canvas.remove();
    };
    requestAnimationFrame(frame);
  }
}
