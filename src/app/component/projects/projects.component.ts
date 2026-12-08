import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Shot {
  id: string;
  label: string;
  src: string;
  alt: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ProjectsComponent {
  readonly productUrl = 'https://dileepgaganr.github.io/moonframe/';
  readonly appStoreUrl = 'https://apps.apple.com/app/id6823798656';

  readonly shots: Shot[] = [
    { id: 'viewer', label: 'Viewer', src: 'assets/images/moonframe/viewer.webp', alt: 'A mountain photo open in the Moonframe viewer, with a filmstrip below' },
    { id: 'library', label: 'Library', src: 'assets/images/moonframe/library.webp', alt: 'The Moonframe library grid, with photos grouped by month' },
    { id: 'editor', label: 'Editor', src: 'assets/images/moonframe/editor.webp', alt: 'The Moonframe photo editor with light and color adjustments' },
    { id: 'duplicates', label: 'Duplicates', src: 'assets/images/moonframe/duplicates.webp', alt: 'Moonframe grouping duplicate photos with a suggested keeper' },
  ];

  readonly features = [
    { icon: 'fa-solid fa-folder-open', text: 'Browses the folders you already have. Nothing imported, copied or uploaded.' },
    { icon: 'fa-solid fa-film', text: 'Plays almost any video: MKV, WebM, AVI and more via VLCKit.' },
    { icon: 'fa-solid fa-wand-magic-sparkles', text: 'Non-destructive, Photos-style editing and background removal.' },
    { icon: 'fa-solid fa-clone', text: 'Finds exact and look-alike duplicates and suggests the keeper.' },
    { icon: 'fa-solid fa-lock', text: 'AES-256-GCM vault unlocked with Touch ID.' },
  ];

  readonly stack = ['Swift', 'SwiftUI', 'Vision (on-device)', 'StoreKit 2', 'VLCKit', 'CryptoKit'];

  active = this.shots[0];

  select(s: Shot): void {
    this.active = s;
  }
}
