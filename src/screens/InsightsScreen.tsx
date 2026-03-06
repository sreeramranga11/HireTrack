import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { SponsoredCard } from '../components/SponsoredCard';

export function InsightsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { stats, applications, planType } = useAppContext();
  const rejected = applications.filter((a) => a.status === 'Rejected').length;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Insights</Text>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text>Total applications: {stats.total}</Text>
        <Text style={{ marginTop: 4 }}>Interviews: {stats.interviews}</Text>
        <Text style={{ marginTop: 4 }}>Offers: {stats.offers}</Text>
        <Text style={{ marginTop: 4 }}>Response rate: {stats.responseRate}%</Text>
        <Text style={{ marginTop: 4 }}>Rejections: {rejected}</Text>
      </View>

      {planType === 'premium' ? (
        <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
          <Text style={{ fontWeight: '700' }}>Premium analytics unlocked</Text>
          <Text style={{ marginTop: 6, color: colors.muted }}>Trends, conversion funnel, weekly summary, and ghosted suggestions are enabled in this MVP scaffold.</Text>
        </View>
      ) : (
        <View style={{ backgroundColor: '#EEF2FF', borderRadius: 16, padding: 12, marginTop: 12 }}>
          <Text style={{ fontWeight: '700' }}>Upgrade for advanced analytics</Text>
          <Text style={{ marginTop: 6, color: colors.muted }}>Remove ads, unlock unlimited tracking, and get weekly recruiting summaries.</Text>
          <Pressable onPress={() => navigation.navigate('Paywall')} style={{ marginTop: 10, backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 10 }}>
            <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '700' }}>See Premium Plans</Text>
          </Pressable>
        </View>
      )}

      {planType === 'free' ? <SponsoredCard /> : null}
    </ScrollView>
  );
}
