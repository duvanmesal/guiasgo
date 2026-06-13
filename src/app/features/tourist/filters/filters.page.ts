import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

import { COLOMBIAN_CITIES, LANGUAGES, SPECIALTIES } from '../../../core/constants/catalog.constants';
import { GuideFilters } from '../../../core/models/domain.models';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.page.html',
  styleUrls: ['./filters.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonCheckbox,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    NgFor,
  ],
})
export class FiltersPage {
  readonly cities = COLOMBIAN_CITIES;
  readonly languages = LANGUAGES;
  readonly specialties = SPECIALTIES;
  readonly data = inject(MockDataService);

  draft: GuideFilters = { ...this.data.filters() };

  private readonly router = inject(Router);

  apply(): void {
    this.data.updateFilters(this.draft);
    void this.router.navigate(['/tourist/home']);
  }

  reset(): void {
    this.data.resetFilters();
    this.draft = { ...this.data.filters() };
  }
}
