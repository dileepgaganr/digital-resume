import { Component } from '@angular/core';

interface SkillGroup {
  title: string;
  icon: string;
  color: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css'],
  standalone: false,
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    { title: 'Cloud & platform', icon: 'fa-solid fa-cloud', color: 'var(--sky)',
      items: ['Azure', 'AWS', 'GCP', 'AKS', 'Kubernetes', 'Docker', 'Istio', 'Azure DevOps', 'CI/CD', 'IaaS / PaaS'] },
    { title: 'AI & data', icon: 'fa-solid fa-robot', color: 'var(--lilac)',
      items: ['AI Agents', 'OpenAI', 'Azure AI', 'LangChain', 'Multi-agent orchestration', 'TensorFlow', 'PyTorch', 'scikit-learn', 'Data engineering'] },
    { title: 'Frontend', icon: 'fa-solid fa-palette', color: 'var(--pink)',
      items: ['Angular', 'React', 'Next.js', 'Vue', 'TypeScript', 'JavaScript'] },
    { title: 'Backend & data stores', icon: 'fa-solid fa-server', color: 'var(--mint)',
      items: ['.NET / .NET Core', 'ASP.NET Core', 'Node.js', 'Microservices', 'SQL Server', 'SQL', 'NoSQL', 'IoT pipelines'] },
  ];

  highlights = [
    { icon: 'fa-solid fa-cloud-arrow-up', title: 'Multi-cloud by default', description: 'Pick the right platform for the job across Azure, AWS and GCP — not the one I happen to know.' },
    { icon: 'fa-solid fa-chess', title: 'Migrations without drama', description: 'Strategic upgrades and cloud migrations that measurably improve responsiveness.' },
    { icon: 'fa-solid fa-puzzle-piece', title: 'Builder’s mindset', description: 'Private-cloud tooling and scalable microservices that lift productivity and revenue.' },
    { icon: 'fa-solid fa-people-group', title: 'Lead & mentor', description: 'Module lead and architect roles — guiding teams from design reviews to production.' },
  ];
}
