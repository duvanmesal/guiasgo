import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { GuideProfile } from '../../../core/models/domain.models';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-guide-detail',
  templateUrl: './guide-detail.page.html',
  styleUrls: ['./guide-detail.page.scss'],
  imports: [CurrencyPipe, IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, NgFor, NgIf, RouterLink],
})
export class GuideDetailPage {
  readonly data = inject(MockDataService);
  readonly guide: GuideProfile | undefined = this.data.getGuideById(inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '');
}
