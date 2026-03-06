import React, { createContext, useContext, useMemo, useState } from 'react';
import { mockApplications } from '../data/mockData';
import { ApplicationStatus, JobApplication, PlanType } from '../types/app';

type AppContextType = {
  applications: JobApplication[];
  planType: PlanType;
  gmailConnected: boolean;
  notificationsEnabled: boolean;
  addApplication: (payload: Omit<JobApplication, 'id' | 'events' | 'relatedEmails'>) => void;
  updateApplication: (id: string, updates: Partial<JobApplication>) => void;
  setPlanType: (plan: PlanType) => void;
  setGmailConnected: (value: boolean) => void;
  setNotificationsEnabled: (value: boolean) => void;
  stats: {
    total: number;
    interviews: number;
    offers: number;
    responseRate: number;
  };
  nextInterview?: JobApplication;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const createId = () => `${Date.now()}-${Math.floor(Math.random() * 100000)}`;

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [applications, setApplications] = useState<JobApplication[]>(mockApplications);
  const [planType, setPlanType] = useState<PlanType>('free');
  const [gmailConnected, setGmailConnected] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const addApplication = (payload: Omit<JobApplication, 'id' | 'events' | 'relatedEmails'>) => {
    setApplications((prev) => [
      {
        ...payload,
        id: createId(),
        events: [{ id: createId(), eventType: 'Application Created', timestamp: new Date().toISOString() }],
        relatedEmails: []
      },
      ...prev
    ]);
  };

  const updateApplication = (id: string, updates: Partial<JobApplication>) => {
    setApplications((prev) =>
      prev.map((application) => {
        if (application.id !== id) return application;
        const statusChanged = updates.status && updates.status !== application.status;
        return {
          ...application,
          ...updates,
          lastStatusUpdateAt: statusChanged ? new Date().toISOString() : application.lastStatusUpdateAt,
          events: statusChanged
            ? [
                {
                  id: createId(),
                  eventType: 'Status Changed',
                  oldStatus: application.status,
                  newStatus: updates.status as ApplicationStatus,
                  timestamp: new Date().toISOString()
                },
                ...application.events
              ]
            : application.events
        };
      })
    );
  };

  const stats = useMemo(() => {
    const total = applications.length;
    const interviews = applications.filter((a) => a.status === 'Interview' || a.status === 'Final Round').length;
    const offers = applications.filter((a) => a.status === 'Offer').length;
    const responded = applications.filter((a) => a.status !== 'Applied' && a.status !== 'Unknown').length;
    const responseRate = total ? Math.round((responded / total) * 100) : 0;

    return { total, interviews, offers, responseRate };
  }, [applications]);

  const nextInterview = useMemo(
    () => applications.find((item) => item.status === 'Interview' || item.status === 'Final Round'),
    [applications]
  );

  return (
    <AppContext.Provider
      value={{
        applications,
        planType,
        gmailConnected,
        notificationsEnabled,
        addApplication,
        updateApplication,
        setPlanType,
        setGmailConnected,
        setNotificationsEnabled,
        stats,
        nextInterview
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
