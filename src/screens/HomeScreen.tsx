import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { StatusPill } from '../components/StatusPill';
import { SponsoredCard } from '../components/SponsoredCard';
import { useAppContext } from '../context/AppContext';
import { colors } from '../theme/colors';

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ width: 145, backgroundColor: colors.card, borderRadius: 16, padding: 12, marginRight: 10 }}>
      <Text style={{ color: colors.muted, fontSize: 12 }}>{label}</Text>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 21, marginTop: 4 }}>{value}</Text>
    </View>
  );
}

export function HomeScreen() {
  const { applications, stats, nextInterview, planType } = useAppContext();
  const recent = [...applications].sort((a, b) => b.lastStatusUpdateAt.localeCompare(a.lastStatusUpdateAt)).slice(0, 4);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
      <Text style={{ fontSize: 28, fontWeight: '700', color: colors.text }}>Your Applications</Text>
      <Text style={{ color: colors.muted, marginTop: 4 }}>{recent.length} recent updates</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }}>
        <StatCard label="Total" value={`${stats.total}`} />
        <StatCard label="Interviews" value={`${stats.interviews}`} />
        <StatCard label="Offers" value={`${stats.offers}`} />
        <StatCard label="Response Rate" value={`${stats.responseRate}%`} />
      </ScrollView>

      <Text style={{ marginTop: 20, marginBottom: 10, fontWeight: '700', fontSize: 18 }}>Recent updates</Text>
      {recent.map((item) => (
        <View key={item.id} style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginBottom: 10 }}>
          <Text style={{ fontWeight: '700', color: colors.text }}>{item.companyName} — {item.roleTitle}</Text>
          <View style={{ marginTop: 6, alignSelf: 'flex-start' }}>
            <StatusPill status={item.status} />
          </View>
          <Text style={{ marginTop: 6, color: colors.muted }}>Updated {new Date(item.lastStatusUpdateAt).toLocaleDateString()}</Text>
        </View>
      ))}

      <Text style={{ marginTop: 14, marginBottom: 10, fontWeight: '700', fontSize: 18 }}>Upcoming interview</Text>
      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12 }}>
        {nextInterview ? (
          <>
            <Text style={{ fontWeight: '700' }}>{nextInterview.companyName}</Text>
            <Text style={{ marginTop: 4, color: colors.muted }}>{nextInterview.roleTitle}</Text>
            <View style={{ marginTop: 8, alignSelf: 'flex-start' }}><StatusPill status={nextInterview.status} /></View>
          </>
        ) : (
          <Text style={{ color: colors.muted }}>No interview scheduled yet.</Text>
        )}
      </View>

      {planType === 'free' ? <SponsoredCard /> : null}
    </ScrollView>
  );
}
