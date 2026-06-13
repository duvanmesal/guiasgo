import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonBadge, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-guide-documents',
  templateUrl: './guide-documents.page.html',
  styleUrls: ['./guide-documents.page.scss'],
  imports: [IonBadge, IonContent, IonHeader, IonTitle, IonToolbar, NgFor],
})
export class GuideDocumentsPage {
  readonly data = inject(MockDataService);
  readonly documents = this.data.getCertificationsByGuide('guide-profile-1');
}
