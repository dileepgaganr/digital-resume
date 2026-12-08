import { YOE } from 'src/app/career';
import { AfterViewChecked, Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { UiService } from 'src/app/services/ui.service';

interface Action { label: string; run: () => void; }
interface Msg { from: 'bot' | 'me'; text: string; actions?: Action[]; }
interface Topic { id: string; q: string; a: string; actions?: Action[]; }

/**
 * "Ask my avatar" — a scripted FAQ chat for recruiters.
 * No API key, no backend, no cost: answers come from the facts on this page.
 */
@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
  standalone: false,
})
export class ChatbotComponent implements AfterViewChecked, OnDestroy {
  @ViewChild('log') log?: ElementRef<HTMLElement>;
  @ViewChild('panel') panel?: ElementRef<HTMLElement>;
  @ViewChild('fab') fab?: ElementRef<HTMLButtonElement>;

  open = false;
  typing = false;
  nudge = false;
  messages: Msg[] = [];
  asked = new Set<string>();
  private shouldScroll = false;
  private sub: Subscription;
  private timers: ReturnType<typeof setTimeout>[] = [];

  topics: Topic[] = [
    {
      id: 'roles', q: 'Are you open to new roles?',
      a: 'Yes! I’m targeting Staff Engineer and Principal Architect roles, plus leadership roles driving AI transformation at scale. Remote or hybrid. The fastest way to start is the contact form or a LinkedIn message.',
      actions: [
        { label: 'Open contact form', run: () => this.goto('contact') },
        { label: 'LinkedIn', run: () => window.open(this.ui.links.linkedin, '_blank', 'noopener') },
      ],
    },
    {
      id: 'build', q: 'What do you build?',
      a: 'Cloud platforms on Azure, AWS & GCP, enterprise full-stack apps, and lately LLM-powered AI agents and multi-agent workflows that automate real business processes.',
      actions: [{ label: 'See what I do', run: () => this.goto('overview') }],
    },
    {
      id: 'stack', q: 'What’s your tech stack?',
      a: 'Azure / AWS / GCP · Angular, React/Next.js, Vue · .NET Core, Node.js · Docker, AKS, Istio · OpenAI, Azure AI, LangChain · SQL & NoSQL · Python ML (PyTorch, TensorFlow).',
      actions: [{ label: 'Open toolbox', run: () => this.goto('skills') }],
    },
    {
      id: 'exp', q: 'How much experience?',
      a: `${YOE} years across 8 companies — TCS, Infosys, L&T Technology Services, Mindtree, Cognizant, H&M, SMBC and now Epsilon — in IoT, retail, banking, insurance and travel. It all started in December 2012.`,
      actions: [{ label: 'View timeline', run: () => this.goto('resume') }],
    },
    {
      id: 'certs', q: 'Any certifications?',
      a: 'Azure Solutions Architect Expert, Azure Data Engineer Associate, Google Cloud AI Agents, and Microsoft OpenHack: AI-Powered Knowledge Mining.',
    },
    {
      id: 'where', q: 'Where are you based?',
      a: 'Irving, Texas (US Central Time) — open to remote or hybrid roles.',
    },
    {
      id: 'resume', q: 'Can I get your résumé?',
      a: 'Of course — I’ll open a print-ready version. Choose “Save as PDF”.',
      actions: [{ label: 'Get résumé', run: () => this.ui.printResume() }],
    },
    {
      id: 'fun', q: 'Tell me something fun',
      a: 'I do solo treks — Himalayas, Alps, the American Southwest. Also: there’s a tiny motorbike version of me riding around this page. Try ⌘K → “Summon the biker”.',
      actions: [{ label: 'Summon the biker', run: () => this.ui.summonBiker$.next() }],
    },
  ];

  constructor(public ui: UiService) {
    this.sub = ui.chatOpen$.subscribe(v => (v ? this.show() : this.hide()));
    // Gentle nudge after a while, once per visit
    this.timers.push(setTimeout(() => { if (!this.open) this.nudge = true; }, 12000));
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll && this.log) {
      this.log.nativeElement.scrollTop = this.log.nativeElement.scrollHeight;
      this.shouldScroll = false;
    }
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    this.timers.forEach(clearTimeout);
  }

  toggle(): void {
    this.open ? this.ui.closeChat() : this.ui.openChat();
  }

  private show(): void {
    if (this.open) return;
    this.open = true;
    this.nudge = false;
    if (this.messages.length === 0) {
      this.messages.push({ from: 'bot', text: 'Hi, I’m Dileep’s avatar. I know the highlights — pick a question below.' });
    }
    this.shouldScroll = true;
    setTimeout(() => this.panel?.nativeElement.querySelector<HTMLElement>('.chip-q')?.focus(), 50);
  }

  private hide(): void {
    if (!this.open) return;
    this.open = false;
    setTimeout(() => this.fab?.nativeElement.focus());
  }

  ask(t: Topic): void {
    if (this.typing) return;
    this.asked.add(t.id);
    this.messages.push({ from: 'me', text: t.q });
    this.typing = true;
    this.shouldScroll = true;
    this.timers.push(setTimeout(() => {
      this.typing = false;
      this.messages.push({ from: 'bot', text: t.a, actions: t.actions });
      this.shouldScroll = true;
    }, this.ui.reducedMotion ? 0 : 650 + Math.random() * 400));
  }

  get remaining(): Topic[] {
    return this.topics.filter(t => !this.asked.has(t.id));
  }

  private goto(id: string): void {
    this.ui.closeChat();
    this.ui.scrollTo(id);
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.open) this.ui.closeChat();
  }
}
