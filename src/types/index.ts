export interface FamilyBlessing {
  relation: string;
  names: string;
}

export interface EventDetails {
  slug: string;
  nameHindi: string;
  nameEnglish: string;
  date: string;
  time: string;
  venue: string;
  mapsUrl: string;
  imageUrl?: string;
}

export interface WeddingConfig {
  groomName: string;
  brideName: string;
  weddingDate: string; // ISO format
  city: string;
  familyBlessings: FamilyBlessing[];
  events: EventDetails[];
  hashtag: string;
  instagramUrl: string;
  whatsappNumber: string;
  musicUrl: string;
  dresscode: string;
  staffHotel: string;
  parking: string;
  weather: string;
}
