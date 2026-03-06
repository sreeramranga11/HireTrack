import React from 'react';
import { Text, View } from 'react-native';
import { ApplicationStatus } from '../types/app';

const toneByStatus: Record<ApplicationStatus, string> = {
  Applied: '#DBEAFE',
  'Recruiter Reachout': '#E9D5FF',
  Assessment: '#FEF3C7',
  Interview: '#CFFAFE',
  'Final Round': '#DDD6FE',
  Offer: '#D1FAE5',
  Rejected: '#FEE2E2',
  Withdrawn: '#F3F4F6',
  Ghosted: '#FFE4E6',
  Unknown: '#E5E7EB'
};

export function StatusPill({ status }: { status: ApplicationStatus }) {
  return (
    <View style={{ backgroundColor: toneByStatus[status], paddingVertical: 4, paddingHorizontal: 8, borderRadius: 999 }}>
      <Text style={{ fontSize: 12, fontWeight: '600' }}>{status}</Text>
    </View>
  );
}
