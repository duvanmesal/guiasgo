import { CurrencyPipe, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonBadge, IonButton, IonIcon } from '@ionic/angular/standalone';

import { GuideProfile } from '../../../core/models/domain.models';

@Component({
  selector: 'app-guide-card',
  templateUrl: './guide-card.component.html',
  styleUrls: ['./guide-card.component.scss'],
  imports: [CurrencyPipe, IonBadge, IonButton, IonIcon, NgFor],
})
export class GuideCardComponent {
  @Input({ required: true }) guide!: GuideProfile;
  @Input() actionLabel = 'Ver guia';
  @Output() action = new EventEmitter<string>();
}
