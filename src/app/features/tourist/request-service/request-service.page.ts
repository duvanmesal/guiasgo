import { CurrencyPipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

import { GuideProfile } from '../../../core/models/domain.models';
import { MockDataService } from '../../../core/services/mock-data.service';
import { ServiceFlowService } from '../../../core/services/service-flow.service';

@Component({
  selector: 'app-request-service',
  templateUrl: './request-service.page.html',
  styleUrls: ['./request-service.page.scss'],
  imports: [
    CurrencyPipe,
    FormsModule,
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonTextarea,
    IonTitle,
    IonToolbar,
    NgIf,
  ],
})
export class RequestServicePage {
  meetingPoint = 'Torre del Reloj';
  notes = 'Recorrido historico de dos horas para dos personas.';

  private readonly data = inject(MockDataService);
  private readonly flow = inject(ServiceFlowService);
  private readonly router = inject(Router);

  readonly guide: GuideProfile | undefined = this.data.getGuideById(inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '');

  submit(guide: GuideProfile): void {
    this.flow.createRequest(guide, this.meetingPoint, this.notes);
    void this.router.navigate(['/service/active']);
  }
}
