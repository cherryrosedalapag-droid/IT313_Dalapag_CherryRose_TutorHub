import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';

type StatusViewProps = {
  status: 'loading' | 'error' | 'empty';
  title: string;
  message?: string;
  onRetry?: () => void;
  retrying?: boolean;
};

export default function StatusView({
  status,
  title,
  message,
  onRetry,
  retrying = false,
}: StatusViewProps) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          status === 'error' && styles.errorIconContainer,
        ]}
      >
        {status === 'loading' && (
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />
        )}

        {status === 'error' && (
          <Ionicons
            name="alert-circle-outline"
            size={38}
            color={colors.error}
          />
        )}

        {status === 'empty' && (
          <Ionicons
            name="file-tray-outline"
            size={38}
            color={colors.primaryDark}
          />
        )}
      </View>

      <Text style={styles.title}>
        {title}
      </Text>

      {message ? (
        <Text style={styles.message}>
          {message}
        </Text>
      ) : null}

      {status === 'error' && onRetry && (
        <Pressable
          style={({ pressed }) => [
            styles.retryButton,
            (pressed || retrying) &&
              styles.disabledButton,
          ]}
          onPress={onRetry}
          disabled={retrying}
          accessibilityRole="button"
          accessibilityLabel="Retry"
          accessibilityState={{
            disabled: retrying,
            busy: retrying,
          }}
        >
          {retrying ? (
            <ActivityIndicator
              size="small"
              color={colors.white}
            />
          ) : (
            <Ionicons
              name="refresh-outline"
              size={20}
              color={colors.white}
            />
          )}

          <Text style={styles.retryText}>
            {retrying ? 'Retrying...' : 'Retry'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },

  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  errorIconContainer: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 27,
  },

  message: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
    maxWidth: 320,
  },

  retryButton: {
    minHeight: 48,
    minWidth: 144,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  retryText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },

  disabledButton: {
    opacity: 0.6,
  },
});