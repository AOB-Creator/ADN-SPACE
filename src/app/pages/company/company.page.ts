import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../i18n/i18n.service';
import { IconComponent, IconName } from '../../shared/icon.component';
import { DroneViewerComponent } from '../../shared/ui/drone-viewer.component';

const DIRECTORY_URL =
  'https://docs.google.com/spreadsheets/d/13C05zmlQQZLwj3fLzx6XHCy1RQ6FzvF0r_nnRV8pJxQ/edit?usp=sharing';

const PARTNER_LOGOS = [1, 2, 3, 4, 5, 6, 8, 9].map((n) => `/images/partner${n}.png`);

/** Company profile rendered with the same panels, pills and KPI tiles as the ops dashboard. */
@Component({
  selector: 'app-company-page',
  standalone: true,
  imports: [RouterLink, IconComponent, DroneViewerComponent],
  templateUrl: './company.page.html',
  styleUrl: './company.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyPage {
  protected readonly i18n = inject(I18nService);
  protected readonly year = new Date().getFullYear();
  protected readonly email = 'business.alpamis@gmail.com';
  protected readonly directoryUrl = DIRECTORY_URL;
  protected readonly logos = PARTNER_LOGOS;

  protected readonly nav = [
    { id: 'about', key: 'about' as const, icon: 'building' as IconName },
    { id: 'applications', key: 'applications' as const, icon: 'grid' as IconName },
    { id: 'technology', key: 'technology' as const, icon: 'cpu' as IconName },
    { id: 'partners', key: 'partners' as const, icon: 'handshake' as IconName },
    { id: 'founders', key: 'founders' as const, icon: 'user' as IconName },
    { id: 'contact', key: 'contact' as const, icon: 'mail' as IconName },
  ];

  /** Icons by index of `applications.items`. */
  protected readonly appIcons: IconName[] = ['flame', 'leaf', 'building', 'shield', 'globe', 'package'];
  /** Icons by index of `relevance.sections`. */
  protected readonly relevanceIcons: IconName[] = ['leaf', 'shield', 'building', 'sparkle', 'globe'];
  /** Tones by index of `decrees.items`. */
  protected readonly decreeTones = ['accent', 'success', 'warning', 'danger'] as const;

  protected readonly founderPhotos = ['/images/Alpamis.jpg', '/images/NIKO.jpg'];

  protected readonly socials: { label: string; href: string; icon: IconName }[] = [
    { label: 'Email', href: `mailto:${this.email}`, icon: 'mail' },
    { label: 'GitHub', href: 'https://github.com/AOB-Creator', icon: 'github' },
  ];

  /** Two-letter monogram from the brand word of a partner's legal name. */
  protected monogram(name: string): string {
    const word = name.replace(/^Shenzhen\s+/i, '').split(/\s+/)[0] ?? name;
    return word.slice(0, 2).toUpperCase();
  }
}
