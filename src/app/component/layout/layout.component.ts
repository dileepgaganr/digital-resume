import { Component, HostListener, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { UiService } from 'src/app/services/ui.service';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
  standalone: false,
})
export class LayoutComponent implements OnInit, OnDestroy {
  isScrolled = false;
  isMenuOpen = false;
  activeSection = 'home';
  progress = 0;
  currentYear = new Date().getFullYear();
  isMac = false;

  navLinks = [
    { id: 'overview', label: 'What I do' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Experience' },
    { id: 'skills', label: 'Toolbox' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  // Biker easter egg state
  walkerVisible = false;
  walkerX = 0;
  walkerFlipped = false;
  walkerRunning = false;

  private sectionIds = ['home', 'overview', 'projects', 'resume', 'skills', 'about', 'contact'];
  private animFrame?: number;
  private walkerTimeout?: ReturnType<typeof setTimeout>;
  private bikerSpeed = 0.5;
  private bikerDirection = 1;
  private laps = 0;
  private isBrowser: boolean;
  private konami: string[] = [];
  private sub?: Subscription;

  constructor(
    public ui: UiService,
    private zone: NgZone,
    @Inject(PLATFORM_ID) platformId: object,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    this.sub = this.ui.summonBiker$.subscribe(() => this.startRiding(true));
    if (!this.ui.reducedMotion) this.walkerTimeout = setTimeout(() => this.startRiding(), 6000);
    this.onWindowScroll();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.walkerTimeout) clearTimeout(this.walkerTimeout);
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const y = window.scrollY;
    this.isScrolled = y > 24;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress = max > 0 ? Math.min(1, y / max) : 0;
    this.updateActiveSection();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    this.konami = [...this.konami, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
    if (this.konami.join(',') === KONAMI.join(',')) {
      this.konami = [];
      this.ui.confetti();
      this.ui.setTheme(this.ui.theme$.value === 'dark' ? 'light' : 'dark');
      this.ui.toast('Konami code! +30 lives. You clearly read the footer.');
      this.startRiding(true);
    }
    if (e.key === 'Escape' && this.isMenuOpen) this.isMenuOpen = false;
  }

  go(event: Event, sectionId: string): void {
    event.preventDefault();
    this.isMenuOpen = false;
    this.ui.scrollTo(sectionId);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  onWalkerClick(): void {
    if (this.walkerRunning) return;
    this.walkerRunning = true;
    this.bikerSpeed = 7;
  }

  private startRiding(summoned = false): void {
    if (!this.isBrowser) return;
    if (this.walkerVisible && !summoned) return;
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    if (this.walkerTimeout) clearTimeout(this.walkerTimeout);

    const goRight = Math.random() > 0.5;
    this.bikerDirection = goRight ? 1 : -1;
    this.walkerFlipped = !goRight;
    this.walkerX = goRight ? -120 : window.innerWidth + 120;
    this.bikerSpeed = summoned ? 2.2 : 0.6;
    this.walkerVisible = true;
    this.walkerRunning = false;
    this.laps = 0;
    this.zone.runOutsideAngular(() => (this.animFrame = requestAnimationFrame(this.ride)));
  }

  private ride = (): void => {
    if (!this.walkerVisible) return;
    this.walkerX += this.bikerSpeed * this.bikerDirection;

    const vw = window.innerWidth;
    const pad = 120;
    const offScreen = this.bikerDirection > 0 ? this.walkerX > vw + pad : this.walkerX < -pad;

    if (offScreen) {
      this.laps++;
      // Leave after a boost, or after two laps so it never gets annoying
      if (this.walkerRunning || this.laps >= 2) {
        this.zone.run(() => {
          this.walkerVisible = false;
          this.walkerRunning = false;
        });
        this.walkerTimeout = setTimeout(() => this.startRiding(), 45000);
        return;
      }
      this.bikerDirection *= -1;
      this.walkerFlipped = this.bikerDirection < 0;
      this.walkerX = this.bikerDirection > 0 ? -pad : vw + pad;
    }
    // Move the sprite directly — no change detection per frame
    const el = document.querySelector<HTMLElement>('.biker');
    if (el) {
      el.style.left = `${this.walkerX}px`;
      el.classList.toggle('biker-flipped', this.walkerFlipped);
    }
    this.animFrame = requestAnimationFrame(this.ride);
  };

  private updateActiveSection(): void {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    for (let i = this.sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(this.sectionIds[i]);
      if (el && el.offsetTop <= scrollPos) {
        this.activeSection = this.sectionIds[i];
        break;
      }
    }
  }
}
