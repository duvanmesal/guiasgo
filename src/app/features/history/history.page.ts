import { CurrencyPipe, DatePipe, NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { SERVICE_STATUS_LABELS } from '../../core/constants/catalog.constants';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  imports: [CurrencyPipe, DatePipe, IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, NgFor, RouterLink],
})
export class HistoryPage {
  readonly data = inject(MockDataService);
  readonly labels = SERVICE_STATUS_LABELS;
}
