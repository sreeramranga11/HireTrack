export type RootStackParamList = {
  Onboarding: undefined;
  Tabs: undefined;
  ApplicationDetail: { applicationId: string };
  EditApplication: { applicationId?: string } | undefined;
  Paywall: undefined;
};

export type TabsParamList = {
  Home: undefined;
  Applications: undefined;
  Insights: undefined;
  Settings: undefined;
};
