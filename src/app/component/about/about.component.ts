import { YOE } from 'src/app/career';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  standalone: false,
})
export class AboutComponent {
  flipped = false;

  stats = [
    { value: YOE, label: 'years building software (since 2012)', color: 'var(--sun)' },
    { value: '8', label: 'companies shipped for', color: 'var(--mint)' },
    { value: '5+', label: 'industry domains', color: 'var(--lilac)' },
    { value: '3', label: 'cloud platforms', color: 'var(--sky)' },
  ];

  certifications = [
    { name: 'Azure Solutions Architect Expert', detail: 'Microsoft · AZ-303 / AZ-304', icon: 'fa-brands fa-microsoft' },
    { name: 'Azure Data Engineer Associate', detail: 'Microsoft Certified', icon: 'fa-solid fa-database' },
    { name: 'Google Cloud AI Agents', detail: 'Google Cloud', icon: 'fa-brands fa-google' },
    { name: 'OpenHack: AI-Powered Knowledge Mining', detail: 'Microsoft', icon: 'fa-solid fa-brain' },
  ];
}
