import { colors } from '@/theme/colors';

import {
  View,
  Text,
  StyleSheet,
  SectionList,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '@/navigation/types';

import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';

import StatusView from '@/components/StatusView';

import type { Booking } from '@/types/tutoring';

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

type BookingSection = {
  title: string;
  data: Booking[];
};

const dayOrder = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

const dayNames: Record<string, string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
};

export default function MyBookingsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const {
    bookings,
    loading,
    error,
    refreshing,
    refresh,
  } = useBookings();

  const {
    sessions,
    loading: sessionsLoading,
    error: sessionsError,
    refreshing: sessionsRefreshing,
    refresh: refreshSessions,
  } = useSessions();

  const handleRefresh = () => {
    void refresh();
    void refreshSessions();
  };

  if (loading || sessionsLoading) {
    return (
      <StatusView
        status="loading"
        title="Loading your bookings..."
      />
    );
  }

  if (error || sessionsError) {
    return (
      <StatusView
        status="error"
        title="Unable to load bookings"
        message={
          error?.message ??
          sessionsError?.message
        }
        onRetry={handleRefresh}
      />
    );
  }

  const groupedBookings = new Map<string, Booking[]>();

  bookings.forEach((booking) => {
    const session = sessions.find(
      (entry) => entry.id === booking.session_id
    );

    const day = session?.day ?? 'Schedule unavailable';

    const existing = groupedBookings.get(day) ?? [];

    existing.push(booking);

    groupedBookings.set(day, existing);
  });

  const sections: BookingSection[] = Array.from(
    groupedBookings.entries()
  )
    .sort(([dayA], [dayB]) => {
      const indexA = dayOrder.indexOf(dayA);
      const indexB = dayOrder.indexOf(dayB);

      return (
        (indexA === -1 ? dayOrder.length : indexA) -
        (indexB === -1 ? dayOrder.length : indexB)
      );
    })
    .map(([day, items]) => ({
      title: dayNames[day] ?? day,
      data: items,
    }));

  const renderBooking = ({
    item,
    index,
    section,
  }: {
    item: Booking;
    index: number;
    section: BookingSection;
  }) => {
    const session = sessions.find(
      (entry) => entry.id === item.session_id
    );

    const isLast = index === section.data.length - 1;

    return (
      <View style={styles.timelineRow}>
        <View style={styles.timelineColumn}>
          <View
            style={[
              styles.timelineDot,
              item.checked_in &&
                styles.checkedTimelineDot,
            ]}
          />

          {!isLast && (
            <View style={styles.timelineLine} />
          )}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.bookingCard,
            pressed && styles.pressedCard,
          ]}
          onPress={() =>
            navigation.navigate('SessionDetails', {
              sessionId: item.session_id,
            })
          }
          accessibilityRole="button"
          accessibilityLabel={`View booking details for ${
            session?.subject ?? 'tutoring session'
          }`}
        >
          <View style={styles.cardHeader}>
            <View style={styles.sessionIcon}>
              <Ionicons
                name="book-outline"
                size={22}
                color={colors.primaryDark}
              />
            </View>

            <View style={styles.sessionInfo}>
              <Text style={styles.subject}>
                {session?.subject ?? 'Tutoring Session'}
              </Text>

              <View style={styles.categoryRow}>
                <View
                  style={[
                    styles.categoryDot,
                    {
                      backgroundColor:
                        session?.color ?? colors.primary,
                    },
                  ]}
                />

                <Text style={styles.category}>
                  {session?.category ?? 'Session'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.badgeRow}>
            <View
              style={[
                styles.badge,
                item.checked_in &&
                  styles.checkedInBadge,
              ]}
            >
              <Ionicons
                name={
                  item.checked_in
                    ? 'checkmark-circle-outline'
                    : 'calendar-outline'
                }
                size={14}
                color={
                  item.checked_in
                    ? '#166534'
                    : colors.primaryDark
                }
              />

              <Text
                style={[
                  styles.badgeText,
                  item.checked_in &&
                    styles.checkedInBadgeText,
                ]}
              >
                {item.checked_in
                  ? 'Checked In'
                  : 'Booked'}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="person-outline"
              size={17}
              color={colors.textSecondary}
            />

            <Text style={styles.infoText}>
              {session?.tutor ?? 'Tutor unavailable'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="time-outline"
              size={17}
              color={colors.textSecondary}
            />

            <Text style={styles.infoText}>
              {session
                ? `${session.day} | ${session.start_time} - ${session.end_time}`
                : 'Schedule unavailable'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color={colors.textSecondary}
            />

            <Text style={styles.infoText}>
              {session?.room ?? 'Room unavailable'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="card-outline"
              size={17}
              color={colors.textSecondary}
            />

            <Text style={styles.infoText}>
              Student ID: {item.student_id}
            </Text>
          </View>

          <View style={styles.topicContainer}>
            <Text style={styles.topicLabel}>
              Tutoring Topic
            </Text>

            <Text style={styles.topicText}>
              {item.topic}
            </Text>
          </View>

          {item.checked_in && (
            <View style={styles.checkedInContainer}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={colors.success}
              />

              <Text style={styles.checkedInText}>
                Successfully Checked In
              </Text>
            </View>
          )}

          <View style={styles.viewDetailsContainer}>
            <Text style={styles.viewDetailsText}>
              View Session Details
            </Text>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.primary}
            />
          </View>
        </Pressable>
      </View>
    );
  };

  return (
    <SectionList
      style={styles.list}
      contentContainerStyle={[
        styles.listContent,
        bookings.length === 0 &&
          styles.emptyListContent,
      ]}
      sections={sections}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderBooking}
      renderSectionHeader={({ section }) => (
        <View style={styles.dayHeader}>
          <Ionicons
            name="calendar-outline"
            size={17}
            color={colors.primaryDark}
          />

          <Text style={styles.dayTitle}>
            {section.title}
          </Text>

          <View style={styles.dayDivider} />
        </View>
      )}
      stickySectionHeadersEnabled={false}
      refreshing={
        refreshing || sessionsRefreshing
      }
      onRefresh={handleRefresh}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={
        bookings.length > 0 ? (
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>
                My Bookings
              </Text>

              <Text style={styles.headerSubtitle}>
                {bookings.length}{' '}
                {bookings.length === 1
                  ? 'booked session'
                  : 'booked sessions'}
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Ionicons
                name="calendar-outline"
                size={27}
                color={colors.primaryDark}
              />
            </View>
          </View>
        ) : undefined
      }
      ListEmptyComponent={
        <View style={styles.container}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="calendar-outline"
              size={42}
              color={colors.primaryDark}
            />
          </View>

          <Text style={styles.title}>
            No bookings yet
          </Text>

          <Text style={styles.description}>
            Your booked tutoring sessions will appear here.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.background,
  },

  listContent: {
    padding: 16,
    paddingBottom: 32,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  iconContainer: {
    width: 84,
    height: 84,
    borderRadius: 16,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primaryDark,
    borderRadius: 12,
    padding: 18,
    gap: 12,
    marginBottom: 20,
  },

  headerContent: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: colors.white,
  },

  headerSubtitle: {
    fontSize: 13,
    color: colors.primaryLight,
    marginTop: 5,
  },

  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    marginBottom: 14,
  },

  dayTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primaryDark,
  },

  dayDivider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 4,
  },

  timelineRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },

  timelineColumn: {
    width: 16,
    alignItems: 'center',
    paddingTop: 20,
  },

  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.primaryLight,
  },

  checkedTimelineDot: {
    backgroundColor: colors.success,
    borderColor: '#DCFCE7',
  },

  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginTop: 4,
  },

  bookingCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },

  pressedCard: {
    opacity: 0.8,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  sessionIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sessionInfo: {
    flex: 1,
  },

  subject: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 23,
  },

  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },

  categoryDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  category: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },

  badgeRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  checkedInBadge: {
    backgroundColor: '#DCFCE7',
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryDark,
  },

  checkedInBadgeText: {
    color: '#166534',
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 13,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 19,
  },

  topicContainer: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    marginTop: 4,
    marginBottom: 12,
  },

  topicLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primaryDark,
    marginBottom: 5,
  },

  topicText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 21,
  },

  checkedInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },

  checkedInText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#166534',
  },

  viewDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  viewDetailsText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
});