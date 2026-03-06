import { JobApplication } from '../types/app';

export const mockApplications: JobApplication[] = [
  {
    id: '1',
    companyName: 'Stripe',
    roleTitle: 'Software Engineer Intern',
    status: 'Interview',
    sourceType: 'auto',
    confidenceScore: 0.93,
    appliedDate: '2026-02-02',
    lastStatusUpdateAt: '2026-03-04T10:30:00.000Z',
    recruiterName: 'Maya Chen',
    recruiterEmail: 'maya@stripe.com',
    locationText: 'San Francisco, CA',
    notes: 'Need to confirm best interview slot by Friday.',
    events: [
      { id: 'e1', eventType: 'Application Created', timestamp: '2026-02-02T09:00:00.000Z' },
      { id: 'e2', eventType: 'Status Changed', oldStatus: 'Applied', newStatus: 'Interview', timestamp: '2026-03-04T10:30:00.000Z' }
    ],
    relatedEmails: [
      {
        id: 'm1',
        subject: 'Interview availability for SWE Intern',
        sender: 'Maya Chen <maya@stripe.com>',
        date: '2026-03-04T10:28:00.000Z',
        preview: 'Thanks for applying. Please share your interview availability...'
      }
    ]
  },
  {
    id: '2',
    companyName: 'Datadog',
    roleTitle: 'SWE Intern',
    status: 'Rejected',
    sourceType: 'auto',
    confidenceScore: 0.98,
    appliedDate: '2026-01-20',
    lastStatusUpdateAt: '2026-03-03T15:00:00.000Z',
    events: [
      { id: 'e3', eventType: 'Status Changed', oldStatus: 'Interview', newStatus: 'Rejected', timestamp: '2026-03-03T15:00:00.000Z' }
    ],
    relatedEmails: [
      {
        id: 'm2',
        subject: 'Update on your application',
        sender: 'careers@datadog.com',
        date: '2026-03-03T15:00:00.000Z',
        preview: 'Unfortunately, we have decided not to move forward at this time...'
      }
    ]
  },
  {
    id: '3',
    companyName: 'Ramp',
    roleTitle: 'Backend Engineer New Grad',
    status: 'Offer',
    sourceType: 'manual',
    appliedDate: '2026-02-11',
    lastStatusUpdateAt: '2026-03-02T09:00:00.000Z',
    notes: 'Offer expires in 2 weeks.',
    events: [
      { id: 'e4', eventType: 'Status Changed', oldStatus: 'Final Round', newStatus: 'Offer', timestamp: '2026-03-02T09:00:00.000Z' }
    ],
    relatedEmails: []
  }
];
