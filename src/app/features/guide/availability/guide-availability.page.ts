import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonItem,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-guide-availability',
  templateUrl: './guide-availability.page.html',
  styleUrls: ['./guide-availability.page.scss'],
  imports: [FormsModule, IonButton, IonCheckbox, IonContent, IonHeader, IonItem, IonTitle, IonToggle, IonToolbar],
})
export class GuideAvailabilityPage {
  availableNow = true;
  mornings = true;
  afternoons = true;
  weekends = false;
}
