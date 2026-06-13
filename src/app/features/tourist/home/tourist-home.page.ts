import { NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonTabBar,
  IonTabButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

import { MockDataService } from '../../../core/services/mock-data.service';
import { GuideCardComponent } from '../../../shared/components/guide-card/guide-card.component';

@Component({
  selector: 'app-tourist-home',
  templateUrl: './tourist-home.page.html',
  styleUrls: ['./tourist-home.page.scss'],
  imports: [
    GuideCardComponent,
    IonButton,
    IonContent,
    IonFooter,
    IonHeader,
    IonIcon,
    IonTabBar,
    IonTabButton,
    IonTitle,
    IonToolbar,
    NgFor,
    NgIf,
    RouterLink,
  ],
})
export class TouristHomePage {
  readonly data = inject(MockDataService);
  private readonly router = inject(Router);

  openGuide(guideId: string): void {
    void this.router.navigate(['/tourist/guides', guideId]);
  }
}
