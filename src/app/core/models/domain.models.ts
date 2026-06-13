export type UserRole = 'tourist' | 'guide' | 'admin' | 'support';

export type AccountStatus = 'active' | 'pending' | 'suspended';

export type CertificationStatus = 'pending' | 'approved' | 'rejected';

export type ServiceStatus =
  | 'requested'
  | 'accepted'
  | 'guide_on_way'
  | 'meeting_point'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'reported';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  photoUrl: string;
  createdAt: string;
  status: AccountStatus;
}

export interface TouristProfile {
  id: string;
  userId: string;
  nationality: string;
  preferredLanguage: string;
  emergencyContact: string;
  interests: string[];
}

export interface GuideProfile {
  id: string;
  userId: string;
  fullName: string;
  photoUrl: string;
  bio: string;
  city: string;
  languages: string[];
  specialties: string[];
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  isVerified: boolean;
  yearsExperience: number;
  latitude: number;
  longitude: number;
  distanceKm: number;
}

export interface GuideCertification {
  id: string;
  guideId: string;
  type: string;
  documentUrl: string;
  status: CertificationStatus;
  issuedBy: string;
  issuedAt: string;
  reviewedAt?: string;
}

export interface Language {
  id: string;
  name: string;
  code: string;
}

export interface Specialty {
  id: string;
  name: string;
  description: string;
}

export interface GuideFilters {
  city: string;
  language: string;
  specialty: string;
  minRating: number;
  onlyAvailable: boolean;
  maxHourlyRate: number;
}

export interface ServiceRequest {
  id: string;
  touristId: string;
  guideId: string;
  guideName: string;
  city: string;
  meetingPoint: string;
  requestedAt: string;
  status: ServiceStatus;
  estimatedPrice: number;
  notes: string;
}

export interface TourSession {
  id: string;
  requestId: string;
  startedAt?: string;
  endedAt?: string;
  status: ServiceStatus;
  routeSummary: string;
}

export interface Review {
  id: string;
  serviceId: string;
  reviewerId: string;
  reviewedUserId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface LocationUpdate {
  id: string;
  userId: string;
  latitude: number;
  longitude: number;
  updatedAt: string;
  accuracy: number;
}

export interface ChatMessage {
  id: string;
  serviceId: string;
  senderId: string;
  message: string;
  sentAt: string;
  readAt?: string;
}

export interface Complaint {
  id: string;
  serviceId: string;
  createdBy: string;
  reason: string;
  description: string;
  status: 'open' | 'in_review' | 'resolved';
  createdAt: string;
}
