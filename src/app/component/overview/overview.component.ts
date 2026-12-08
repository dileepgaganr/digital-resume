import { Component } from '@angular/core';
import { UiService } from 'src/app/services/ui.service';

interface Service {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
  size?: 'wide' | 'tall';
}

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css'],
  standalone: false,
})
export class OverviewComponent {
  constructor(public ui: UiService) {}

  services: Service[] = [
    {
      icon: 'fa-solid fa-robot',
      title: 'AI agents & intelligent automation',
      description:
        'LLM-powered autonomous agents, multi-agent orchestration and tool-augmented workflows that automate real business processes — built with OpenAI, Azure AI, LangChain and custom frameworks.',
      tags: ['OpenAI', 'Azure AI', 'LangChain', 'Multi-agent'],
      color: 'var(--lilac)',
      size: 'wide',
    },
    {
      icon: 'fa-solid fa-cloud',
      title: 'Cloud architecture',
      description: 'IaaS & PaaS on Azure, AWS and GCP — designed for scale, security and sensible cloud bills.',
      tags: ['Azure', 'AWS', 'GCP'],
      color: 'var(--sky)',
      size: 'tall',
    },
    {
      icon: 'fa-solid fa-layer-group',
      title: 'Full-stack products',
      description: 'Enterprise web apps with Angular, React/Next.js, Vue, .NET Core and Node.js.',
      tags: ['Angular', 'React', '.NET'],
      color: 'var(--sun)',
    },
    {
      icon: 'fa-solid fa-gears',
      title: 'DevOps & platforms',
      description: 'CI/CD on Azure DevOps, Docker, AKS and Istio service meshes for cloud and on-prem.',
      tags: ['Docker', 'AKS', 'Istio'],
      color: 'var(--mint)',
    },
    {
      icon: 'fa-solid fa-microchip',
      title: 'IoT solutions',
      description: 'End-to-end IoT: device-to-cloud ingestion, real-time analytics and visualisation.',
      tags: ['Azure IoT', 'Streaming'],
      color: 'var(--pink)',
    },
    {
      icon: 'fa-solid fa-brain',
      title: 'AI / ML engineering',
      description: 'Predictive analytics, NLP and computer vision with TensorFlow, PyTorch and scikit-learn.',
      tags: ['PyTorch', 'TensorFlow'],
      color: 'var(--pop)',
    },
  ];
}
