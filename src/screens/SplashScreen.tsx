
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { colors } from '@/theme/colors';
import { StatusBar } from 'expo-status-bar';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.brandContainer}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="TutorHub logo"
        />
      </View>

      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="small"
          color={colors.amber}
        />

        <Text style={styles.loadingText}>
          Loading your session...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  brandContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 280,
    height: 280,
    maxWidth: '100%',
    borderRadius: 28,
  },

  loadingContainer: {
    position: 'absolute',
    bottom: 64,
    left: 24,
    right: 24,
    alignItems: 'center',
    gap: 14,
  },

  loadingText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.primaryLight,
    textAlign: 'center',
  },
});
