import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { StatusPill } from '../components/StatusPill';
import { ApplicationStatus } from '../types/app';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type FilterType = 'All' | ApplicationStatus | 'Manual only' | 'Auto only';

const filterOptions: FilterType[] = ['All', 'Applied', 'Assessment', 'Interview', 'Final Round', 'Offer', 'Rejected', 'Ghosted', 'Manual only', 'Auto only'];

export function ApplicationsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { applications } = useAppContext();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');

  const filtered = useMemo(() => {
    return applications
      .filter((item) => {
        const q = `${item.companyName} ${item.roleTitle}`.toLowerCase();
        return q.includes(query.toLowerCase());
      })
      .filter((item) => {
        if (filter === 'All') return true;
        if (filter === 'Manual only') return item.sourceType === 'manual';
        if (filter === 'Auto only') return item.sourceType === 'auto';
        return item.status === filter;
      })
      .sort((a, b) => b.lastStatusUpdateAt.localeCompare(a.lastStatusUpdateAt));
  }, [applications, query, filter]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Applications</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search company or role"
        style={{ backgroundColor: colors.card, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, marginTop: 12 }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
        {filterOptions.map((option) => (
          <Pressable key={option} onPress={() => setFilter(option)} style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, marginRight: 8, backgroundColor: filter === option ? colors.accent : '#E8ECF5' }}>
            <Text style={{ color: filter === option ? '#FFF' : colors.text, fontWeight: '600', fontSize: 12 }}>{option}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable onPress={() => navigation.navigate('EditApplication')} style={{ marginTop: 12, backgroundColor: colors.accent, paddingVertical: 11, borderRadius: 12 }}>
        <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '700' }}>Add Application</Text>
      </Pressable>

      {filtered.length ? (
        filtered.map((item) => (
          <Pressable key={item.id} onPress={() => navigation.navigate('ApplicationDetail', { applicationId: item.id })} style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 10 }}>
            <Text style={{ fontWeight: '700', color: colors.text }}>{item.companyName}</Text>
            <Text style={{ marginTop: 2, color: colors.muted }}>{item.roleTitle}</Text>
            <View style={{ marginTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <StatusPill status={item.status} />
              <Text style={{ color: colors.muted, fontSize: 12 }}>{item.sourceType === 'auto' ? 'Auto' : 'Manual'}</Text>
            </View>
          </Pressable>
        ))
      ) : (
        <View style={{ marginTop: 24, backgroundColor: colors.card, padding: 16, borderRadius: 16 }}>
          <Text style={{ fontWeight: '700' }}>No applications yet</Text>
          <Text style={{ color: colors.muted, marginTop: 4 }}>Connect Gmail or add one manually to get started.</Text>
        </View>
      )}
    </ScrollView>
  );
}
