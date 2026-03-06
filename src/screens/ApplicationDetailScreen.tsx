import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAppContext } from '../context/AppContext';
import { StatusPill } from '../components/StatusPill';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'ApplicationDetail'>;

export function ApplicationDetailScreen({ route, navigation }: Props) {
  const { applicationId } = route.params;
  const { applications } = useAppContext();
  const app = applications.find((item) => item.id === applicationId);

  if (!app) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Application not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>{app.companyName}</Text>
      <Text style={{ color: colors.muted, marginTop: 2 }}>{app.roleTitle}</Text>
      <View style={{ marginTop: 10, alignSelf: 'flex-start' }}><StatusPill status={app.status} /></View>

      <Pressable onPress={() => navigation.navigate('EditApplication', { applicationId: app.id })} style={{ marginTop: 12, backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 10 }}>
        <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '700' }}>Edit Application</Text>
      </Pressable>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Main info</Text>
        <Text style={{ marginTop: 6, color: colors.muted }}>Applied: {app.appliedDate}</Text>
        <Text style={{ marginTop: 4, color: colors.muted }}>Last update: {new Date(app.lastStatusUpdateAt).toLocaleString()}</Text>
        {app.recruiterEmail ? <Text style={{ marginTop: 4, color: colors.muted }}>Recruiter: {app.recruiterEmail}</Text> : null}
        {typeof app.confidenceScore === 'number' ? <Text style={{ marginTop: 4, color: colors.muted }}>Parser confidence: {Math.round(app.confidenceScore * 100)}%</Text> : null}
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Notes</Text>
        <Text style={{ marginTop: 6, color: colors.muted }}>{app.notes || 'No notes yet.'}</Text>
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Timeline</Text>
        {app.events.map((event) => (
          <View key={event.id} style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ fontWeight: '600' }}>{event.eventType}</Text>
            {event.newStatus ? <Text style={{ color: colors.muted }}>{event.oldStatus} → {event.newStatus}</Text> : null}
            <Text style={{ color: colors.muted, fontSize: 12 }}>{new Date(event.timestamp).toLocaleString()}</Text>
          </View>
        ))}
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Related emails</Text>
        {app.relatedEmails.length ? (
          app.relatedEmails.map((email) => (
            <View key={email.id} style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <Text style={{ fontWeight: '600' }}>{email.subject}</Text>
              <Text style={{ color: colors.muted }}>{email.sender}</Text>
              <Text numberOfLines={2} style={{ color: colors.muted }}>{email.preview}</Text>
            </View>
          ))
        ) : (
          <Text style={{ color: colors.muted, marginTop: 6 }}>No related emails attached.</Text>
        )}
      </View>
    </ScrollView>
  );
}
