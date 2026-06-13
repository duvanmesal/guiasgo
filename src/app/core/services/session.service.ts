import { Injectable, signal } from '@angular/core';

import { UserRole } from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly roleSignal = signal<UserRole>('tourist');
  private readonly signedInSignal = signal(false);

  readonly activeRole = this.roleSignal.asReadonly();
  readonly signedIn = this.signedInSignal.asReadonly();

  signIn(role: UserRole = this.roleSignal()): void {
    this.roleSignal.set(role);
    this.signedInSignal.set(true);
  }

  selectRole(role: UserRole): void {
    this.roleSignal.set(role);
  }
}
