import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAppContext } from '../context/AppContext';
import { APPLICATION_STATUSES, ApplicationStatus } from '../types/app';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'EditApplication'>;

export function EditApplicationScreen({ route, navigation }: Props) {
  const existingId = route.params?.applicationId;
  const { applications, addApplication, updateApplication } = useAppContext();
  const existing = useMemo(() => applications.find((item) => item.id === existingId), [applications, existingId]);

  const [companyName, setCompanyName] = useState(existing?.companyName ?? '');
  const [roleTitle, setRoleTitle] = useState(existing?.roleTitle ?? '');
  const [status, setStatus] = useState<ApplicationStatus>(existing?.status ?? 'Applied');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [locationText, setLocationText] = useState(existing?.locationText ?? '');
  const [recruiterEmail, setRecruiterEmail] = useState(existing?.recruiterEmail ?? '');

  const onSave = () => {
    if (!companyName.trim() || !roleTitle.trim()) return;

    if (existing) {
      updateApplication(existing.id, { companyName, roleTitle, status, notes, locationText, recruiterEmail });
    } else {
      addApplication({
        companyName,
        roleTitle,
        status,
        sourceType: 'manual',
        appliedDate: new Date().toISOString().slice(0, 10),
        lastStatusUpdateAt: new Date().toISOString(),
        notes,
        locationText,
        recruiterEmail
      });
    }

    navigation.goBack();
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>{existing ? 'Edit application' : 'Add application'}</Text>

      <TextInput placeholder="Company" value={companyName} onChangeText={setCompanyName} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 11, marginTop: 12 }} />
      <TextInput placeholder="Role" value={roleTitle} onChangeText={setRoleTitle} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 11, marginTop: 10 }} />
      <TextInput placeholder="Location (optional)" value={locationText} onChangeText={setLocationText} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 11, marginTop: 10 }} />
      <TextInput placeholder="Recruiter email (optional)" autoCapitalize="none" value={recruiterEmail} onChangeText={setRecruiterEmail} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 11, marginTop: 10 }} />

      <Text style={{ marginTop: 12, marginBottom: 8, fontWeight: '600' }}>Status</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {APPLICATION_STATUSES.map((option) => (
          <Pressable key={option} onPress={() => setStatus(option)} style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: status === option ? colors.accent : '#E8ECF5', marginRight: 8 }}>
            <Text style={{ color: status === option ? '#FFF' : colors.text, fontWeight: '600' }}>{option}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <TextInput placeholder="Notes" multiline value={notes} onChangeText={setNotes} style={{ backgroundColor: colors.card, borderRadius: 12, padding: 11, marginTop: 10, minHeight: 110, textAlignVertical: 'top' }} />

      <View style={{ flexDirection: 'row', marginTop: 14, gap: 10 }}>
        <Pressable onPress={() => navigation.goBack()} style={{ flex: 1, backgroundColor: '#DDE3EF', borderRadius: 12, paddingVertical: 12 }}>
          <Text style={{ textAlign: 'center', fontWeight: '700' }}>Cancel</Text>
        </Pressable>
        <Pressable onPress={onSave} style={{ flex: 1, backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 12 }}>
          <Text style={{ textAlign: 'center', fontWeight: '700', color: '#FFF' }}>Save</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
