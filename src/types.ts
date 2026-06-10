export type GenderType = 'Male' | 'Female' | 'Other';
export type AppointmentStatus = 'pending' | 'approved' | 'rejected';
export type ConsultationType = 'In-Clinic' | 'Video Consultation';

export interface Appointment {
  id?: string;
  patientName: string;
  phone: string;
  age: number;
  gender: GenderType;
  problem: string;
  preferredDate: string;
  preferredTime: string;
  status: AppointmentStatus;
  type: ConsultationType;
  createdAt: any; // Firestore serverTimestamp or Date object
}

export interface Inquiry {
  id?: string;
  name: string;
  phone: string;
  message: string;
  createdAt: any; // Firestore serverTimestamp or Date object
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Diabetes' | 'Blood Pressure' | 'Seasonal Illness' | 'Lifestyle' | 'Preventive';
  excerpt: string;
  content: string;
  readTime: string;
  date: string;
  image: string;
  author: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Appointments' | 'Consultation' | 'Clinic Timings';
}

export interface PatientReview {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  treatment: string;
  verified: boolean;
}
