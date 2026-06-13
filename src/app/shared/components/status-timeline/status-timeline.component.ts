import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';

import { SERVICE_STATUS_LABELS, SERVICE_STATUS_SEQUENCE } from '../../../core/constants/catalog.constants';
import { ServiceStatus } from '../../../core/models/domain.models';

@Component({
  selector: 'app-status-timeline',
  templateUrl: './status-timeline.component.html',
  styleUrls: ['./status-timeline.component.scss'],
  imports: [IonIcon, NgFor],
})
export class StatusTimelineComponent {
  @Input({ required: true }) currentStatus!: ServiceStatus;

  readonly statuses = SERVICE_STATUS_SEQUENCE;
  readonly labels = SERVICE_STATUS_LABELS;

  isDone(status: ServiceStatus): boolean {
    return this.statuses.indexOf(status) <= this.statuses.indexOf(this.currentStatus);
  }
}
