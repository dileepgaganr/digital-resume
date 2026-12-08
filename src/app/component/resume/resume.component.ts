import { YOE } from 'src/app/career';
import { Component } from '@angular/core';
import { UiService } from 'src/app/services/ui.service';

interface TimelineEntry {
  role: string;
  company: string;
  period: string;
  type: 'work' | 'education';
  badges: string[];
}

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.css'],
  standalone: false,
})
export class ResumeComponent {
  yoe = YOE;
  constructor(public ui: UiService) {}

  private palette = ['var(--sun)', 'var(--mint)', 'var(--lilac)', 'var(--sky)', 'var(--pink)', 'var(--pop)'];

  timeline: TimelineEntry[] = [
    { role: 'Senior Software Engineer', company: 'Epsilon', period: 'Present', type: 'work', badges: ['Next.js', 'Vue', '.NET Core', 'Azure', 'AI Agents', 'Microservices'] },
    { role: 'Senior Software Engineer', company: 'SMBC', period: '', type: 'work', badges: ['Angular', '.NET Core', 'Azure', 'Microservices'] },
    { role: 'Senior Software Engineer (Software Architect)', company: 'H&M', period: '', type: 'work', badges: ['Docker', 'AKS', 'Istio', 'Angular', 'Cloud Architecture'] },
    { role: 'Senior Product Specialist', company: 'Cognizant', period: '', type: 'work', badges: ['Docker', 'AKS', 'Istio', 'Angular', 'Cloud Architecture'] },
    { role: 'Module Lead', company: 'Mindtree Ltd', period: '', type: 'work', badges: ['Angular', 'ASP.NET Core', 'Team Leadership'] },
    { role: 'Senior Engineer', company: 'L&T Technology Services', period: '', type: 'work', badges: ['Angular', '.NET', 'Azure', 'IoT'] },
    { role: 'Senior Systems Engineer', company: 'Infosys', period: '', type: 'work', badges: ['SQL', 'Performance Optimization'] },
    { role: 'Systems Engineer', company: 'Tata Consultancy Services (TCS)', period: 'Dec 2012', type: 'work', badges: ['Full-Stack', '.NET', 'SQL Server'] },
  ];

  education: TimelineEntry = {
    role: 'Bachelor of Engineering',
    company: 'Sri Siddhartha Institute of Technology',
    period: '2008 – 2012',
    type: 'education',
    badges: ['GPA 8.42', 'IEEE', 'ISTE'],
  };

  color(i: number): string {
    return this.palette[i % this.palette.length];
  }

  initials(company: string): string {
    const clean = company.replace(/\(.*?\)/g, '').replace(/&/g, ' ').trim();
    const words = clean.split(/\s+/).filter(w => /^[A-Za-z]/.test(w));
    if (clean.length <= 4) return clean.toUpperCase();
    return words.slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }
}
