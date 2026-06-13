import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { SessionService } from '../../core/services/session.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, NgFor, RouterLink],
})
export class ProfilePage {
  readonly session = inject(SessionService);
  readonly interests = ['Patrimonio', 'Gastronomia', 'Naturaleza', 'Experiencias locales'];
}
