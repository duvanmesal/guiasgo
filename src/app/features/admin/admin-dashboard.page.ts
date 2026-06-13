import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  imports: [IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, NgFor, RouterLink],
})
export class AdminDashboardPage {
  readonly data = inject(MockDataService);
}
