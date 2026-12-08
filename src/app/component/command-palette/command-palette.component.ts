import { Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { UiService } from 'src/app/services/ui.service';

interface Command {
  id: string;
  label: string;
  hint: string;
  icon: string;
  group: 'Navigate' | 'Actions' | 'Links' | 'Fun';
  run: () => void;
}

/** ⌘K / Ctrl+K command palette — keyboard-first navigation and a few easter eggs. */
@Component({
  selector: 'app-command-palette',
  templateUrl: './command-palette.component.html',
  styleUrls: ['./command-palette.component.css'],
  standalone: false,
})
export class CommandPaletteComponent implements OnDestroy {
  @ViewChild('input') input?: ElementRef<HTMLInputElement>;

  open = false;
  query = '';
  active = 0;
  private lastFocus: HTMLElement | null = null;
  private sub: Subscription;

  commands: Command[] = [
    { id: 'home', label: 'Go to top', hint: 'Home', icon: 'fa-solid fa-house', group: 'Navigate', run: () => this.ui.scrollTo('home') },
    { id: 'work', label: 'What I do', hint: 'Services', icon: 'fa-solid fa-bolt', group: 'Navigate', run: () => this.ui.scrollTo('overview') },
    { id: 'projects', label: 'Projects', hint: 'Moonframe for Mac', icon: 'fa-solid fa-rocket', group: 'Navigate', run: () => this.ui.scrollTo('projects') },
    { id: 'exp', label: 'Experience', hint: 'Timeline', icon: 'fa-solid fa-briefcase', group: 'Navigate', run: () => this.ui.scrollTo('resume') },
    { id: 'skills', label: 'Toolbox', hint: 'Skills', icon: 'fa-solid fa-toolbox', group: 'Navigate', run: () => this.ui.scrollTo('skills') },
    { id: 'about', label: 'About me', hint: 'Bio, certifications', icon: 'fa-solid fa-user', group: 'Navigate', run: () => this.ui.scrollTo('about') },
    { id: 'contact', label: 'Contact', hint: 'Send a message', icon: 'fa-solid fa-paper-plane', group: 'Navigate', run: () => this.ui.scrollTo('contact') },
    { id: 'resume', label: 'Download résumé (PDF)', hint: 'Print-ready', icon: 'fa-solid fa-file-arrow-down', group: 'Actions', run: () => this.ui.printResume() },
    { id: 'chat', label: 'Ask my avatar', hint: 'Recruiter FAQ', icon: 'fa-solid fa-comment-dots', group: 'Actions', run: () => this.ui.openChat() },
    { id: 'theme', label: 'Toggle dark / light mode', hint: 'Theme', icon: 'fa-solid fa-circle-half-stroke', group: 'Actions', run: () => this.ui.toggleTheme() },
    { id: 'copy', label: 'Copy link to this portfolio', hint: 'Share', icon: 'fa-solid fa-link', group: 'Actions', run: () => this.ui.copy(location.origin, 'Portfolio link copied') },
    { id: 'li', label: 'LinkedIn', hint: 'linkedin.com/in/dileepgaganr', icon: 'fa-brands fa-linkedin-in', group: 'Links', run: () => window.open(this.ui.links.linkedin, '_blank', 'noopener') },
    { id: 'gh', label: 'GitHub', hint: 'github.com/dileepgaganr', icon: 'fa-brands fa-github', group: 'Links', run: () => window.open(this.ui.links.github, '_blank', 'noopener') },
    { id: 'confetti', label: 'Throw confetti', hint: 'Why not', icon: 'fa-solid fa-champagne-glasses', group: 'Fun', run: () => this.ui.confetti() },
    { id: 'biker', label: 'Summon the biker', hint: 'Vroom', icon: 'fa-solid fa-motorcycle', group: 'Fun', run: () => this.ui.summonBiker$.next() },
  ];

  constructor(public ui: UiService) {
    this.sub = ui.paletteOpen$.subscribe(v => (v ? this.show() : this.hide()));
  }

  ngOnDestroy(): void { this.sub.unsubscribe(); }

  get results(): Command[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.commands;
    return this.commands.filter(c => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }

  isFirstOfGroup(list: Command[], i: number): boolean {
    return i === 0 || list[i - 1].group !== list[i].group;
  }

  onQuery(value: string): void {
    this.query = value;
    this.active = 0;
  }

  exec(c: Command): void {
    this.ui.closePalette();
    setTimeout(() => c.run(), 60);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    const target = e.target as HTMLElement;
    const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.open ? this.ui.closePalette() : this.ui.openPalette();
      return;
    }
    if (!this.open) {
      if (e.key === '/' && !typing) { e.preventDefault(); this.ui.openPalette(); }
      return;
    }
    const list = this.results;
    if (e.key === 'Escape') { e.preventDefault(); this.ui.closePalette(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); this.active = list.length ? (this.active + 1) % list.length : 0; this.scrollActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.active = list.length ? (this.active - 1 + list.length) % list.length : 0; this.scrollActive(); }
    else if (e.key === 'Enter' && list[this.active]) { e.preventDefault(); this.exec(list[this.active]); }
    else if (e.key === 'Tab') { e.preventDefault(); this.input?.nativeElement.focus(); }
  }

  private scrollActive(): void {
    setTimeout(() => document.getElementById(`cmd-${this.results[this.active]?.id}`)?.scrollIntoView({ block: 'nearest' }));
  }

  private show(): void {
    if (this.open) return;
    this.lastFocus = document.activeElement as HTMLElement | null;
    this.open = true;
    this.query = '';
    this.active = 0;
    document.body.style.overflow = 'hidden';
    setTimeout(() => this.input?.nativeElement.focus(), 20);
  }

  private hide(): void {
    if (!this.open) return;
    this.open = false;
    document.body.style.overflow = '';
    this.lastFocus?.focus?.();
  }
}
