import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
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

import { SERVICE_STATUS_LABELS } from '../../../core/constants/catalog.constants';
import { ServiceFlowService } from '../../../core/services/service-flow.service';

@Component({
  selector: 'app-guide-home',
  templateUrl: './guide-home.page.html',
  styleUrls: ['./guide-home.page.scss'],
  imports: [
    IonButton,
    IonContent,
    IonFooter,
    IonHeader,
    IonIcon,
    IonTabBar,
    IonTabButton,
    IonTitle,
    IonToolbar,
    NgIf,
    RouterLink,
  ],
})
export class GuideHomePage {
  readonly flow = inject(ServiceFlowService);
  readonly labels = SERVICE_STATUS_LABELS;
}
