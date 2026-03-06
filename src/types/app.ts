export const APPLICATION_STATUSES = [
  'Applied',
  'Recruiter Reachout',
  'Assessment',
  'Interview',
  'Final Round',
  'Offer',
  'Rejected',
  'Withdrawn',
  'Ghosted',
  'Unknown'
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export type SourceType = 'auto' | 'manual';
export type PlanType = 'free' | 'premium';

export type ApplicationEvent = {
  id: string;
  eventType: string;
  oldStatus?: ApplicationStatus;
  newStatus?: ApplicationStatus;
  timestamp: string;
  note?: string;
};

export type RelatedEmail = {
  id: string;
  subject: string;
  sender: string;
  date: string;
  preview: string;
};

export type JobApplication = {
  id: string;
  companyName: string;
  roleTitle: string;
  status: ApplicationStatus;
  sourceType: SourceType;
  confidenceScore?: number;
  appliedDate: string;
  lastStatusUpdateAt: string;
  recruiterName?: string;
  recruiterEmail?: string;
  locationText?: string;
  notes?: string;
  events: ApplicationEvent[];
  relatedEmails: RelatedEmail[];
};
