import React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

export function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { planType, gmailConnected, notificationsEnabled, setGmailConnected, setNotificationsEnabled } = useAppContext();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Settings</Text>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Plan</Text>
        <Text style={{ marginTop: 6, color: colors.muted }}>{planType === 'premium' ? 'Premium' : 'Free'}</Text>
        <Pressable onPress={() => navigation.navigate('Paywall')} style={{ marginTop: 10, backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 10 }}>
          <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '700' }}>{planType === 'premium' ? 'Manage Subscription' : 'Upgrade to Premium'}</Text>
        </Pressable>
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Connected Gmail</Text>
        <View style={{ marginTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.muted }}>{gmailConnected ? 'Connected (read-only)' : 'Not connected'}</Text>
          <Switch value={gmailConnected} onValueChange={setGmailConnected} />
        </View>
      </View>

      <View style={{ backgroundColor: colors.card, borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Notifications</Text>
        <View style={{ marginTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.muted }}>Interview, offer, rejection alerts</Text>
          <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
        </View>
      </View>

      <View style={{ backgroundColor: '#FEE2E2', borderRadius: 16, padding: 12, marginTop: 12 }}>
        <Text style={{ fontWeight: '700', color: '#991B1B' }}>Danger Zone</Text>
        <Text style={{ color: '#B91C1C', marginTop: 4 }}>Delete account data and disconnect Gmail permanently (stub action for MVP scaffold).</Text>
      </View>
    </ScrollView>
  );
}
