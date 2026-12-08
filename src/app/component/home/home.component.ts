import { YOE } from 'src/app/career';
import { Component, OnDestroy } from '@angular/core';
import { UiService } from 'src/app/services/ui.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false,
})
export class HomeComponent implements OnDestroy {
  yoe = YOE;
  typewriterStrings = [
    'Azure Solutions Architect',
    'AI agent builder',
    'Full-stack engineer',
    'AI transformation leader',
  ];

  /** Lines the avatar says, cycled on click. */
  private lines = [
    'Hey! I’m Dileep. I design cloud platforms and build AI agents.',
    `${YOE} years shipping for retail, banking, insurance & IoT.`,
    'Off the clock: mountains, motorbikes and a camera.',
    'Hiring a Staff Engineer or Principal Architect? Ask my avatar — or say hi below.',
  ];
  lineIndex = 0;
  bubble = this.lines[0];
  waving = true;
  talking = false;
  private clicks = 0;
  private timers: ReturnType<typeof setTimeout>[] = [];

  techs = [
    { icon: 'fa-brands fa-microsoft', name: 'Azure' },
    { icon: 'fa-brands fa-aws', name: 'AWS' },
    { icon: 'fa-brands fa-google', name: 'GCP' },
    { icon: 'fa-solid fa-robot', name: 'AI Agents' },
    { icon: 'fa-solid fa-link', name: 'LangChain' },
    { icon: 'fa-brands fa-angular', name: 'Angular' },
    { icon: 'fa-brands fa-react', name: 'React / Next.js' },
    { icon: 'fa-brands fa-vuejs', name: 'Vue' },
    { icon: 'fa-solid fa-code', name: '.NET Core' },
    { icon: 'fa-brands fa-node-js', name: 'Node.js' },
    { icon: 'fa-brands fa-docker', name: 'Docker' },
    { icon: 'fa-solid fa-dharmachakra', name: 'Kubernetes / AKS' },
    { icon: 'fa-brands fa-python', name: 'Python' },
    { icon: 'fa-solid fa-database', name: 'SQL & NoSQL' },
  ];

  constructor(public ui: UiService) {
    this.timers.push(setTimeout(() => (this.waving = false), 2400));
    this.speak();
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearTimeout);
  }

  onAvatarClick(): void {
    this.clicks++;
    this.lineIndex = (this.lineIndex + 1) % this.lines.length;
    this.bubble = this.lines[this.lineIndex];
    this.waving = this.lineIndex === 0;
    if (this.waving) this.timers.push(setTimeout(() => (this.waving = false), 2200));
    this.speak();
    if (this.clicks === 7) {
      this.ui.confetti();
      this.ui.toast('Achievement unlocked: persistent clicker. You’d make a great recruiter.');
    }
  }

  private speak(): void {
    this.talking = true;
    const duration = Math.min(2400, 40 * this.bubble.length);
    this.timers.push(setTimeout(() => (this.talking = false), duration));
  }

  go(id: string, e?: Event): void {
    e?.preventDefault();
    this.ui.scrollTo(id);
  }
}
