import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Paywall'>;

export function PaywallScreen({ navigation }: Props) {
  const { planType, setPlanType } = useAppContext();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: '700' }}>Track everything automatically</Text>
      <Text style={{ color: colors.muted, marginTop: 8 }}>Upgrade to remove ads, unlock advanced analytics, and sync more frequently.</Text>

      <View style={{ marginTop: 16, backgroundColor: colors.card, borderRadius: 16, padding: 14 }}>
        <Text style={{ fontWeight: '700' }}>Premium</Text>
        <Text style={{ marginTop: 6, color: colors.muted }}>• Unlimited applications</Text>
        <Text style={{ marginTop: 3, color: colors.muted }}>• No ads</Text>
        <Text style={{ marginTop: 3, color: colors.muted }}>• Ghosted detection + weekly summary</Text>
        <Text style={{ marginTop: 3, color: colors.muted }}>• Advanced insights</Text>
        <Text style={{ marginTop: 10, fontWeight: '700' }}>$6.99/month or $49.99/year</Text>
      </View>

      <Pressable onPress={() => setPlanType(planType === 'premium' ? 'free' : 'premium')} style={{ marginTop: 12, backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 12 }}>
        <Text style={{ textAlign: 'center', color: '#FFF', fontWeight: '700' }}>{planType === 'premium' ? 'Downgrade to Free (demo)' : 'Upgrade to Premium (demo)'}</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()} style={{ marginTop: 10, backgroundColor: '#DDE3EF', borderRadius: 12, paddingVertical: 12 }}>
        <Text style={{ textAlign: 'center', fontWeight: '700' }}>Back</Text>
      </Pressable>

      <Text style={{ marginTop: 8, fontSize: 12, color: colors.muted, textAlign: 'center' }}>Restore purchases and store-compliant billing flows should be integrated for production.</Text>
    </ScrollView>
  );
}
