import { computed, Injectable, signal } from '@angular/core';

import { DEFAULT_GUIDE_FILTERS } from '../constants/catalog.constants';
import {
  Complaint,
  GuideCertification,
  GuideFilters,
  GuideProfile,
  Review,
  ServiceRequest,
  User,
} from '../models/domain.models';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly filtersSignal = signal<GuideFilters>({ ...DEFAULT_GUIDE_FILTERS });

  readonly filters = this.filtersSignal.asReadonly();

  readonly users: User[] = [
    {
      id: 'tourist-1',
      fullName: 'Laura Martinez',
      email: 'laura@example.com',
      phone: '+57 300 111 2233',
      role: 'tourist',
      photoUrl: 'assets/avatar-tourist.svg',
      createdAt: '2026-06-01T10:00:00.000Z',
      status: 'active',
    },
    {
      id: 'guide-1',
      fullName: 'Camila Rojas',
      email: 'camila@example.com',
      phone: '+57 301 222 3344',
      role: 'guide',
      photoUrl: 'assets/avatar-guide.svg',
      createdAt: '2026-05-10T10:00:00.000Z',
      status: 'active',
    },
  ];

  readonly guides: GuideProfile[] = [
    {
      id: 'guide-profile-1',
      userId: 'guide-1',
      fullName: 'Camila Rojas',
      photoUrl: 'assets/avatar-guide.svg',
      bio: 'Guia profesional en patrimonio historico, rutas coloniales y experiencias para viajeros internacionales.',
      city: 'Cartagena',
      languages: ['Espanol', 'Ingles', 'Frances'],
      specialties: ['Historia y patrimonio', 'Gastronomia'],
      hourlyRate: 120000,
      rating: 4.9,
      reviewCount: 128,
      isAvailable: true,
      isVerified: true,
      yearsExperience: 7,
      latitude: 10.422,
      longitude: -75.547,
      distanceKm: 1.4,
    },
    {
      id: 'guide-profile-2',
      userId: 'guide-2',
      fullName: 'Andres Quintero',
      photoUrl: 'assets/avatar-guide-alt.svg',
      bio: 'Especialista en naturaleza, comunidades locales y recorridos de bajo impacto en la Sierra Nevada.',
      city: 'Santa Marta',
      languages: ['Espanol', 'Ingles'],
      specialties: ['Naturaleza', 'Aventura'],
      hourlyRate: 150000,
      rating: 4.8,
      reviewCount: 96,
      isAvailable: true,
      isVerified: true,
      yearsExperience: 9,
      latitude: 11.24,
      longitude: -74.211,
      distanceKm: 3.1,
    },
    {
      id: 'guide-profile-3',
      userId: 'guide-3',
      fullName: 'Juliana Salazar',
      photoUrl: 'assets/avatar-guide-alt.svg',
      bio: 'Experta en cultura cafetera, fincas tradicionales y experiencias familiares en el Eje Cafetero.',
      city: 'Eje Cafetero',
      languages: ['Espanol', 'Portugues'],
      specialties: ['Cafe', 'Naturaleza'],
      hourlyRate: 100000,
      rating: 4.7,
      reviewCount: 82,
      isAvailable: false,
      isVerified: true,
      yearsExperience: 5,
      latitude: 4.814,
      longitude: -75.694,
      distanceKm: 7.8,
    },
    {
      id: 'guide-profile-4',
      userId: 'guide-4',
      fullName: 'Mateo Vargas',
      photoUrl: 'assets/avatar-guide.svg',
      bio: 'Guia urbano para museos, arte publico, arquitectura y recorridos historicos en Bogota.',
      city: 'Bogota',
      languages: ['Espanol', 'Ingles'],
      specialties: ['Historia y patrimonio'],
      hourlyRate: 90000,
      rating: 4.6,
      reviewCount: 74,
      isAvailable: true,
      isVerified: false,
      yearsExperience: 4,
      latitude: 4.711,
      longitude: -74.072,
      distanceKm: 2.7,
    },
  ];

  readonly certifications: GuideCertification[] = [
    {
      id: 'cert-1',
      guideId: 'guide-profile-1',
      type: 'Tarjeta profesional de guia',
      documentUrl: 'mock://certificacion-camila',
      status: 'approved',
      issuedBy: 'Registro Nacional de Turismo',
      issuedAt: '2024-02-12',
      reviewedAt: '2026-05-12',
    },
    {
      id: 'cert-2',
      guideId: 'guide-profile-1',
      type: 'Primeros auxilios',
      documentUrl: 'mock://primeros-auxilios-camila',
      status: 'approved',
      issuedBy: 'Cruz Roja Colombiana',
      issuedAt: '2025-08-04',
      reviewedAt: '2026-05-12',
    },
    {
      id: 'cert-3',
      guideId: 'guide-profile-4',
      type: 'Validacion asociacion local',
      documentUrl: 'mock://validacion-mateo',
      status: 'pending',
      issuedBy: 'Asociacion turistica local',
      issuedAt: '2026-05-29',
    },
  ];

  readonly reviews: Review[] = [
    {
      id: 'review-1',
      serviceId: 'service-1',
      reviewerId: 'tourist-1',
      reviewedUserId: 'guide-1',
      rating: 5,
      comment: 'Excelente manejo del ingles y mucho conocimiento historico.',
      createdAt: '2026-05-21T16:20:00.000Z',
    },
    {
      id: 'review-2',
      serviceId: 'service-2',
      reviewerId: 'tourist-2',
      reviewedUserId: 'guide-1',
      rating: 5,
      comment: 'Puntual, clara y muy profesional.',
      createdAt: '2026-05-24T11:30:00.000Z',
    },
  ];

  readonly history: ServiceRequest[] = [
    {
      id: 'history-1',
      touristId: 'tourist-1',
      guideId: 'guide-profile-1',
      guideName: 'Camila Rojas',
      city: 'Cartagena',
      meetingPoint: 'Torre del Reloj',
      requestedAt: '2026-05-21T13:00:00.000Z',
      status: 'completed',
      estimatedPrice: 240000,
      notes: 'Recorrido historico por ciudad amurallada.',
    },
    {
      id: 'history-2',
      touristId: 'tourist-1',
      guideId: 'guide-profile-2',
      guideName: 'Andres Quintero',
      city: 'Santa Marta',
      meetingPoint: 'Bahia de Santa Marta',
      requestedAt: '2026-05-28T09:00:00.000Z',
      status: 'cancelled',
      estimatedPrice: 180000,
      notes: 'Cancelado por lluvia fuerte.',
    },
  ];

  readonly complaints: Complaint[] = [
    {
      id: 'complaint-1',
      serviceId: 'history-2',
      createdBy: 'tourist-1',
      reason: 'Cancelacion',
      description: 'Se registro cancelacion por condiciones climaticas.',
      status: 'resolved',
      createdAt: '2026-05-28T09:30:00.000Z',
    },
  ];

  readonly filteredGuides = computed(() => {
    const filters = this.filtersSignal();

    return this.guides.filter((guide) => {
      const cityMatches = !filters.city || guide.city === filters.city;
      const languageMatches = !filters.language || guide.languages.includes(filters.language);
      const specialtyMatches = !filters.specialty || guide.specialties.includes(filters.specialty);
      const ratingMatches = guide.rating >= filters.minRating;
      const availabilityMatches = !filters.onlyAvailable || guide.isAvailable;
      const rateMatches = guide.hourlyRate <= filters.maxHourlyRate;

      return cityMatches && languageMatches && specialtyMatches && ratingMatches && availabilityMatches && rateMatches;
    });
  });

  updateFilters(filters: Partial<GuideFilters>): void {
    this.filtersSignal.update((current) => ({ ...current, ...filters }));
  }

  resetFilters(): void {
    this.filtersSignal.set({ ...DEFAULT_GUIDE_FILTERS });
  }

  getGuideById(id: string): GuideProfile | undefined {
    return this.guides.find((guide) => guide.id === id);
  }

  getCertificationsByGuide(guideId: string): GuideCertification[] {
    return this.certifications.filter((certification) => certification.guideId === guideId);
  }
}
