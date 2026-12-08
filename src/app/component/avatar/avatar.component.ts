import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

let nextId = 0;

export type Mood = 'idle' | 'curious' | 'happy' | 'wink' | 'wow' | 'think';

/** Which face to pull for the link or button under the pointer. */
export function moodFor(target: EventTarget | null): Mood {
  const el = target instanceof Element ? target.closest('a, button, [role="button"]') : null;
  if (!el) return 'idle';
  const href = (el.getAttribute('href') || '').toLowerCase();
  const text = `${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`.toLowerCase();
  if (href.includes('moonframe') || href.includes('apps.apple.com')) return 'wow';
  if (href.includes('linkedin.com')) return 'happy';
  if (href.includes('github.com')) return 'wink';
  if (href.startsWith('mailto:') || /hire me|let.s talk|say hi|send|ask my avatar/.test(text)) return 'happy';
  if (/résumé|resume|pdf/.test(text)) return 'think';
  if (el.querySelector('app-avatar') || el.closest('app-avatar')) return 'happy';
  return 'curious';
}

/**
 * Illustrated avatar of Dileep, traced from his photo.
 * - Eyes follow the pointer and the face turns slightly toward it (outside Angular, no change detection)
 * - Blinks now and then; `talking` moves the mouth, `waving` gives a little wiggle
 * - Pulls a different face for the link or button under the pointer (see moodFor)
 */
@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
  host: { 'data-mood': 'idle' },
})
export class AvatarComponent implements AfterViewInit, OnDestroy {
  @Input() size = 320;
  @Input() bg = 'var(--mint)';
  @Input() waving = false;
  @Input() talking = false;
  @Input() trackPointer = true;
  @Input() label = 'Dileep Gagan Rajanna';

  readonly uid = `av${nextId++}`;

  private raf = 0;
  private isBrowser: boolean;

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
    @Inject(PLATFORM_ID) platformId: object,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser || !this.trackPointer) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.onPointer, { passive: true });
      document.addEventListener('pointerover', this.onOver, { passive: true });
      document.addEventListener('focusin', this.onOver);
    });
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    window.removeEventListener('pointermove', this.onPointer);
    document.removeEventListener('pointerover', this.onOver);
    document.removeEventListener('focusin', this.onOver);
    cancelAnimationFrame(this.raf);
  }

  private onOver = (e: Event): void => {
    const mood = moodFor(e.target);
    const el = this.host.nativeElement;
    if (el.getAttribute('data-mood') !== mood) el.setAttribute('data-mood', mood);
  };

  private onPointer = (e: PointerEvent): void => {
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(() => {
      const el = this.host.nativeElement;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      // Pointer offset from the eyes (about 42% down the badge)
      const rx = e.clientX - (rect.left + rect.width / 2);
      const ry = e.clientY - (rect.top + rect.height * 0.42);
      const dist = Math.hypot(rx, ry) || 1;
      const reach = Math.min(dist / (rect.width * 0.9), 1);
      const ux = rx / dist;
      const uy = ry / dist;
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      const dx = clamp(rx / window.innerWidth);
      const dy = clamp(ry / window.innerHeight);
      const set = (k: string, v: number, unit = 'px') => el.style.setProperty(k, `${v.toFixed(2)}${unit}`);
      set('--px', ux * reach * 4);
      set('--py', uy * reach * 2.4);
      set('--fx', ux * reach * 2.2);
      set('--fy', uy * reach * 1.4);
      set('--lean', dx * 3, 'deg');
      set('--shift-x', dx * 5);
      set('--shift-y', dy * 2.5);
    });
  };
}
