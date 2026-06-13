import { GuideFilters, Language, ServiceStatus, Specialty } from '../models/domain.models';

export const COLOMBIAN_CITIES = [
  'Bogota',
  'Medellin',
  'Cartagena',
  'Santa Marta',
  'Cali',
  'San Andres',
  'Villa de Leyva',
  'Eje Cafetero',
];

export const LANGUAGES: Language[] = [
  { id: 'lang-es', name: 'Espanol', code: 'es' },
  { id: 'lang-en', name: 'Ingles', code: 'en' },
  { id: 'lang-fr', name: 'Frances', code: 'fr' },
  { id: 'lang-pt', name: 'Portugues', code: 'pt' },
];

export const SPECIALTIES: Specialty[] = [
  {
    id: 'history',
    name: 'Historia y patrimonio',
    description: 'Recorridos culturales, centros historicos y memoria local.',
  },
  {
    id: 'nature',
    name: 'Naturaleza',
    description: 'Senderismo, avistamiento y experiencias al aire libre.',
  },
  {
    id: 'gastronomy',
    name: 'Gastronomia',
    description: 'Mercados, cocina local y rutas de sabor.',
  },
  {
    id: 'coffee',
    name: 'Cafe',
    description: 'Fincas cafeteras, catacion y cultura cafetera.',
  },
  {
    id: 'adventure',
    name: 'Aventura',
    description: 'Actividades activas con acompanamiento certificado.',
  },
];

export const DEFAULT_GUIDE_FILTERS: GuideFilters = {
  city: 'Cartagena',
  language: 'Ingles',
  specialty: 'Historia y patrimonio',
  minRating: 4,
  onlyAvailable: true,
  maxHourlyRate: 180000,
};

export const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  requested: 'Solicitado',
  accepted: 'Aceptado',
  guide_on_way: 'Guia en camino',
  meeting_point: 'Punto de encuentro',
  in_progress: 'En recorrido',
  completed: 'Completado',
  cancelled: 'Cancelado',
  reported: 'Reportado',
};

export const SERVICE_STATUS_SEQUENCE: ServiceStatus[] = [
  'requested',
  'accepted',
  'guide_on_way',
  'meeting_point',
  'in_progress',
  'completed',
];
