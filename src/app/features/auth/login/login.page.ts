import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

import { SessionService } from '../../../core/services/session.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonTitle, IonToolbar, RouterLink],
})
export class LoginPage {
  email = 'laura@example.com';
  password = 'prototipo';

  private readonly router = inject(Router);
  private readonly session = inject(SessionService);

  submit(): void {
    this.session.signIn();
    const target = this.session.activeRole() === 'guide' ? '/guide/home' : this.session.activeRole() === 'admin' ? '/admin' : '/tourist/home';
    void this.router.navigate([target]);
  }
}
