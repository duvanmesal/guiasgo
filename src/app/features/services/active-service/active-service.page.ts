import { CurrencyPipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { SERVICE_STATUS_LABELS } from '../../../core/constants/catalog.constants';
import { ServiceFlowService } from '../../../core/services/service-flow.service';
import { StatusTimelineComponent } from '../../../shared/components/status-timeline/status-timeline.component';

@Component({
  selector: 'app-active-service',
  templateUrl: './active-service.page.html',
  styleUrls: ['./active-service.page.scss'],
  imports: [CurrencyPipe, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, NgIf, RouterLink, StatusTimelineComponent],
})
export class ActiveServicePage {
  readonly flow = inject(ServiceFlowService);
  readonly labels = SERVICE_STATUS_LABELS;
}
