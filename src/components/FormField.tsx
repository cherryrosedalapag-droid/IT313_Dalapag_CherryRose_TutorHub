import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import type { TextInputProps } from 'react-native';
import { colors } from '@/theme/colors';

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export default function FormField({
  label,
  error,
  style,
  ...inputProps
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
      </Text>

      <TextInput
        {...inputProps}
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.input,
          inputProps.multiline && styles.multiline,
          !!error && styles.inputError,
          style,
        ]}
      />

      {!!error && (
        <Text style={styles.errorText}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },

  input: {
    minHeight: 50,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },

  multiline: {
    minHeight: 110,
    textAlignVertical: 'top',
  },

  inputError: {
    borderColor: colors.error,
    backgroundColor: '#FEF2F2',
  },

  errorText: {
    color: colors.error,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
    lineHeight: 18,
  },
});