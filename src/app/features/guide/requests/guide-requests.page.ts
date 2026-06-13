import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { SERVICE_STATUS_LABELS } from '../../../core/constants/catalog.constants';
import { ServiceFlowService } from '../../../core/services/service-flow.service';

@Component({
  selector: 'app-guide-requests',
  templateUrl: './guide-requests.page.html',
  styleUrls: ['./guide-requests.page.scss'],
  imports: [IonButton, IonContent, IonHeader, IonTitle, IonToolbar, NgIf, RouterLink],
})
export class GuideRequestsPage {
  readonly flow = inject(ServiceFlowService);
  readonly labels = SERVICE_STATUS_LABELS;

  private readonly router = inject(Router);

  accept(): void {
    this.flow.setStatus('accepted');
    void this.router.navigate(['/service/active']);
  }

  reject(): void {
    this.flow.cancel();
  }
}
