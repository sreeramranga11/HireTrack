import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { ApplicationsScreen } from '../screens/ApplicationsScreen';
import { InsightsScreen } from '../screens/InsightsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ApplicationDetailScreen } from '../screens/ApplicationDetailScreen';
import { EditApplicationScreen } from '../screens/EditApplicationScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { PaywallScreen } from '../screens/PaywallScreen';
import { RootStackParamList, TabsParamList } from './types';
import { useAppContext } from '../context/AppContext';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tabs = createBottomTabNavigator<TabsParamList>();

function TabsNavigator() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Applications" component={ApplicationsScreen} />
      <Tabs.Screen name="Insights" component={InsightsScreen} />
      <Tabs.Screen name="Settings" component={SettingsScreen} />
    </Tabs.Navigator>
  );
}

export function AppNavigator() {
  const { gmailConnected } = useAppContext();

  return (
    <NavigationContainer>
      <RootStack.Navigator>
        {!gmailConnected ? <RootStack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} /> : null}
        <RootStack.Screen name="Tabs" component={TabsNavigator} options={{ headerShown: false }} />
        <RootStack.Screen name="ApplicationDetail" component={ApplicationDetailScreen} options={{ title: 'Application' }} />
        <RootStack.Screen name="EditApplication" component={EditApplicationScreen} options={{ title: 'Edit' }} />
        <RootStack.Screen name="Paywall" component={PaywallScreen} options={{ title: 'Premium' }} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
