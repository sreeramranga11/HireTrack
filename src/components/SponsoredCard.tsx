import React from 'react';
import { Text, View } from 'react-native';
import { colors } from '../theme/colors';

export function SponsoredCard() {
  return (
    <View style={{ backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA', borderRadius: 16, padding: 14, marginTop: 12 }}>
      <Text style={{ color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 4 }}>Sponsored</Text>
      <Text style={{ color: colors.text, fontWeight: '700' }}>Prepare smarter for interviews</Text>
      <Text style={{ color: colors.muted, marginTop: 4 }}>Try a technical mock interview platform and keep improving your conversion rate.</Text>
    </View>
  );
}
