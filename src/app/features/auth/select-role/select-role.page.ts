import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular/standalone';

import { SessionService } from '../../../core/services/session.service';
import { UserRole } from '../../../core/models/domain.models';

@Component({
  selector: 'app-select-role',
  templateUrl: './select-role.page.html',
  styleUrls: ['./select-role.page.scss'],
  imports: [IonButton, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, RouterLink],
})
export class SelectRolePage {
  private readonly router = inject(Router);
  private readonly session = inject(SessionService);

  choose(role: UserRole): void {
    this.session.selectRole(role);
    void this.router.navigate(['/auth/register']);
  }
}
