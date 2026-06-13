import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-map',
  templateUrl: './map.page.html',
  styleUrls: ['./map.page.scss'],
  imports: [IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, NgFor, RouterLink],
})
export class MapPage {
  readonly data = inject(MockDataService);
  private readonly router = inject(Router);

  openGuide(guideId: string): void {
    void this.router.navigate(['/tourist/guides', guideId]);
  }
}
