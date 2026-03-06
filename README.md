# HireTrack

Mobile MVP implementation scaffold (React Native + Expo) for the job application tracker described in `docs/mobile-mvp-spec.md`.

## Run locally

1. Install dependencies:
   - `npm install`
2. Start Expo:
   - `npm run start`
3. Open in iOS/Android simulator or Expo Go.

## Included MVP scaffold

- Onboarding flow with trust and Gmail-connect steps.
- Bottom-tab navigation: Home, Applications, Insights, Settings.
- Application list/search/filter and detail timeline.
- Manual add/edit application form.
- Free vs premium gating demo and paywall screen.
- Sponsored ad card placement for free tier.

## Notes

- Current implementation uses local in-memory state and mock data.
- Gmail OAuth, backend sync/parsing, notifications, billing receipts, and ads SDK wiring are intentionally stubbed for the next implementation phase.
