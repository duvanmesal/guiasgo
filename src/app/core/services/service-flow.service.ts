import { Injectable, computed, signal } from '@angular/core';

import { SERVICE_STATUS_SEQUENCE } from '../constants/catalog.constants';
import { GuideProfile, ServiceRequest, ServiceStatus } from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class ServiceFlowService {
  private readonly activeRequestSignal = signal<ServiceRequest | null>(null);

  readonly activeRequest = this.activeRequestSignal.asReadonly();
  readonly hasActiveRequest = computed(() => this.activeRequestSignal() !== null);

  createRequest(guide: GuideProfile, meetingPoint: string, notes: string): ServiceRequest {
    const request: ServiceRequest = {
      id: `service-${Date.now()}`,
      touristId: 'tourist-1',
      guideId: guide.id,
      guideName: guide.fullName,
      city: guide.city,
      meetingPoint,
      requestedAt: new Date().toISOString(),
      status: 'requested',
      estimatedPrice: guide.hourlyRate * 2,
      notes,
    };

    this.activeRequestSignal.set(request);
    return request;
  }

  setStatus(status: ServiceStatus): void {
    this.activeRequestSignal.update((request) => (request ? { ...request, status } : request));
  }

  advance(): void {
    const request = this.activeRequestSignal();

    if (!request) {
      return;
    }

    const currentIndex = SERVICE_STATUS_SEQUENCE.indexOf(request.status);
    const nextStatus = SERVICE_STATUS_SEQUENCE[currentIndex + 1];

    if (nextStatus) {
      this.setStatus(nextStatus);
    }
  }

  cancel(): void {
    this.setStatus('cancelled');
  }

  report(): void {
    this.setStatus('reported');
  }
}
