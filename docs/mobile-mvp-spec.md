# HireTrack Mobile MVP Spec

## Product Summary

HireTrack is a mobile-first iOS and Android app that connects to a user's Gmail inbox, detects job-application-related emails, and automatically creates/updates job application records in a clean recruiting dashboard.

Core promise: **stop manually tracking applications in spreadsheets or notes—let HireTrack monitor your inbox and keep your pipeline updated automatically.**

## 1) Product Goals

### Primary Goal
- Automatically track job-application status updates by scanning incoming email.

### Secondary Goals
- Reduce manual tracking in spreadsheets/notes.
- Provide a centralized recruiting pipeline optimized for short mobile sessions.
- Surface useful recruiting insights.
- Monetize with premium + non-intrusive ads.

### Non-goals (MVP)
- No job board.
- No in-app job applying.
- No collaboration workflows.
- No browser extension.
- No desktop-first analytics.
- No Outlook in v1 (Gmail first).

## 2) Target Users
- Primary: students and early-career candidates applying at high volume.
- Secondary: professionals running mid-career job searches.

Pain points addressed:
- Lost context across many applications.
- Status updates buried in email.
- Missed interview/rejection/offer updates.
- Need metrics like response/interview rate.
- Trust concerns around email permissions.

## 3) Value Proposition
**Connect Gmail once, and HireTrack automatically tracks application statuses for you.**

## 4) Mobile Product Philosophy
- Understandable in <5 seconds.
- Important content above the fold.
- Minimal typing.
- One-thumb friendly.
- Clean cards and bottom sheets.
- Strong loading/empty states.
- Meaningful push notifications only.

## 5) Tech Stack Recommendation

### Frontend
- Preferred: React Native + Expo.
- Alternative: Flutter.

### Backend / Data / Infra
- Backend: Next.js API routes, Node, or FastAPI.
- Database: Postgres (Supabase/Neon acceptable).
- Auth: Clerk/Supabase/Firebase/custom with secure mobile tokens.
- Email: Gmail API (read-only scope).
- AI parsing: OpenAI or Anthropic with strict JSON output.
- Billing: App-store-compliant mobile purchase flows + backend subscription state.
- Ads: AdMob native/banners for free tier.
- Notifications: Expo Notifications / FCM / APNs.

## 6) System Behavior
1. User signs up and connects Gmail.
2. Backend runs initial sync and fetches relevant emails.
3. AI classifies and extracts structured fields.
4. System creates or updates applications.
5. App shows dashboard updates.
6. Background sync continues (plan-based frequency).
7. Push alerts fire for high-priority events.

**Rule:** all auto-generated records must be editable.

## 7) MVP Feature Set

### Must-have
- Auth + onboarding.
- Gmail OAuth connect/disconnect.
- Initial + recurring email sync.
- AI classification/extraction.
- Auto create/update application records.
- Home dashboard.
- Application list + detail timeline.
- Manual add/edit.
- Search, filter, sort.
- Push notifications (major events only).
- Free + premium gating.
- Billing state + compliant purchase strategy.
- Free-tier ad placements.
- Settings privacy/data controls.

### Nice-to-have
- Ghosted suggestion logic.
- Weekly summary.
- Interview calendar extraction.
- CSV export.

## 8) Email Parsing Taxonomy

### Email Categories
- Confirmation
- Rejection
- Interview request
- Interview scheduled
- Assessment/OA
- Offer
- Waitlist/hold
- Recruiter outreach
- Irrelevant

### Internal Application Status Enum
- Applied
- Recruiter Reachout
- Assessment
- Interview
- Final Round
- Offer
- Rejected
- Withdrawn
- Ghosted
- Unknown

### Extracted Fields
- company_name
- role_title
- status
- location_text (optional)
- employment_type (optional)
- recruiter_name (optional)
- recruiter_email (optional)
- email_subject
- email_received_at
- interview_datetime_start (optional)
- raw_confidence_score
- explanation_short

### Matching Strategy
Use weighted matching by:
1. company + similar role title
2. sender/recruiter domain + company
3. thread id
4. fuzzy title similarity

If low confidence: create a suggested record instead of auto-merge.

## 9) Navigation
Bottom tabs:
1. Home
2. Applications
3. Insights
4. Settings

## 10) Core Screen Requirements

### Home
- Greeting/title
- Key stats cards
- Recent updates feed
- Upcoming interview card
- Pipeline snapshot
- Free-tier ad near lower section only

### Applications
- Search, filter, sort, add
- Card items: company, role, status, updated date, source badge
- Pull-to-refresh + empty states
- Optional inline ad (free only, low frequency)

### Application Detail
- Header with company/role/status
- Editable key info
- Notes
- Timeline of events
- Related email snippets
- Actions: edit, correct status, merge, mark incorrect parse, delete

### Manual Add/Edit
- Full-screen form with core fields
- Large save button
- Lightweight validation

### Insights
- Free: key metrics + simple chart + upsell + ad
- Premium: trends, funnel, ghosted counts, weekly deltas

### Settings
- Account
- Gmail connection
- Notifications
- Sync preferences
- Privacy/data usage
- Billing/manage subscription
- Danger zone (delete data/logout)

## 11) Monetization

### Free Tier
- 1 Gmail account
- up to 75 applications
- daily sync
- basic insights
- ads visible

### Premium Tier
- unlimited tracking
- sync every 1-3 hours
- no ads
- ghosted detection
- weekly summary
- advanced analytics

Suggested pricing:
- $6.99/month or $49.99/year (optionally $7.99/$59.99)

## 12) Data Model (MVP Tables)
- users
- email_accounts
- applications
- application_events
- parsed_emails
- subscriptions
- notification_events
- ad_impressions (optional)

(Use fields from full spec in planning tickets and migrations.)

## 13) Background Jobs
- Initial sync: scan last 6-12 months with job-targeted queries.
- Recurring sync:
  - Free: daily
  - Premium: every 1-3 hours
- Idempotency required by provider_message_id.

## 14) AI Parsing Requirements
- Strict structured JSON output (no free-form-only responses).
- Retry malformed output once, then mark for retry queue.
- Confidence routing:
  - High: auto-apply update
  - Medium: apply + mark reviewable
  - Low: queue/ignore for MVP

## 15) Security & Privacy
- Explicit read-only Gmail messaging.
- Token encryption at rest.
- Least-privileged scopes.
- No plaintext raw email in logs.
- Endpoint rate limiting.
- Secure webhook verification for billing.
- User controls: disconnect Gmail + delete all data.

## 16) Notification Policy
Send for:
- interview request
- interview scheduled
- offer detected
- rejection detected
- first-import sync completion

Do not send for low-signal parser noise.

## 17) MVP Build Order
1. Auth + schema + Gmail connect + email fetch.
2. AI parser + create/update logic + Home/Applications/Detail UI.
3. Onboarding polish + manual edits + search/filter + push.
4. Premium gating + paywall + billing plumbing.
5. Ads + insights + privacy/settings refinement.
6. Stretch: ghosted detection + weekly summary + export.

## 18) Acceptance Criteria
A new user can:
1. Install and sign up.
2. Connect Gmail.
3. Import relevant emails.
4. See auto-created applications.
5. Edit and manage statuses in-app.
6. Receive meaningful push notifications.
7. Upgrade to premium with clear plan state.
8. See ads only on free tier.

## 19) Product Tone & UX Quality Bar
- Calm, modern, trustworthy language.
- Clear hierarchy, rounded cards, generous spacing.
- Minimal clutter.
- Mobile-native interactions and states.

