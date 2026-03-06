import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppContext } from '../context/AppContext';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

export function OnboardingScreen({ navigation }: Props) {
  const { setGmailConnected, setNotificationsEnabled } = useAppContext();
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Automatically track your applications',
      subtitle: 'HireTrack scans job-related inbox updates and keeps your pipeline organized.'
    },
    {
      title: 'Privacy first',
      subtitle: 'Gmail access is read-only, you can disconnect anytime, and only relevant recruiting emails are processed.'
    },
    {
      title: 'Connect Gmail',
      subtitle: 'Connect Gmail to start the first import and build your dashboard.'
    },
    {
      title: 'Enable notifications',
      subtitle: 'Get alerts for interviews, offers, rejections, and major status updates.'
    }
  ];

  const isLast = step === steps.length - 1;

  const onContinue = () => {
    if (step === 2) setGmailConnected(true);
    if (step === 3) setNotificationsEnabled(true);
    if (isLast) {
      navigation.replace('Tabs');
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 30, fontWeight: '800', color: colors.text, marginBottom: 12 }}>HireTrack</Text>
      <Text style={{ fontSize: 24, fontWeight: '700', color: colors.text }}>{steps[step].title}</Text>
      <Text style={{ marginTop: 10, color: colors.muted, lineHeight: 21 }}>{steps[step].subtitle}</Text>

      <Pressable onPress={onContinue} style={{ marginTop: 26, backgroundColor: colors.accent, borderRadius: 14, paddingVertical: 12 }}>
        <Text style={{ color: '#FFF', textAlign: 'center', fontWeight: '700' }}>{isLast ? 'Finish Setup' : 'Continue'}</Text>
      </Pressable>

      <Text style={{ marginTop: 10, color: colors.muted, textAlign: 'center' }}>Step {step + 1} of {steps.length}</Text>
    </View>
  );
}
