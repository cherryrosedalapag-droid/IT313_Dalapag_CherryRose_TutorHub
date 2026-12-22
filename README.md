# TutorHub

**Learn together. Grow together.**

TutorHub is a mobile application designed to help students discover, browse, and book peer tutoring sessions. It provides a convenient platform for managing tutoring appointments, location-based check-ins, session reminders, and student profiles.

## Project Information

| Information | Details |
|---|---|
| Application Name | TutorHub |
| Course | IT313 - Mobile Programming |
| Student | Cherry Rose Dalapag |
| Institution | University of Science and Technology of Southern Philippines |
| Campus | Villanueva Campus |
| Instructor | Jomar C. Llevado, MIT |
| Version | 1.0.0 |
| Platform | Android |

## Application Logo

<img src="assets/logo.png" alt="TutorHub Logo" width="150">

## Main Features

- User registration, login, and logout
- Browse available tutoring sessions
- Search sessions by subject or tutor
- Filter sessions by category
- View tutoring session details
- Book tutoring sessions with form validation
- View personal bookings
- Cancel existing bookings
- Location-based check-in within 200 meters
- Schedule and cancel session reminders
- Manage student profile photos
- Loading, empty, and error states
- Custom application logo and splash screen

## Application Screenshots

### Authentication and Sessions

| Login | Registration | Sessions |
|:---:|:---:|:---:|
| <img src="screenshot/login.png" width="220"> | <img src="screenshot/register.png" width="220"> | <img src="screenshot/session.png" width="220"> |

### Session Details and Bookings

| Session Details | Book Session | My Bookings |
|:---:|:---:|:---:|
| <img src="screenshot/session%20details.png" width="220"> | <img src="screenshot/book%20session.png" width="220"> | <img src="screenshot/my%20booking.png" width="220"> |

### Profile

| Student Profile |
|:---:|
| <img src="screenshot/profile.png" width="220"> |

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Mobile development framework |
| TypeScript | Type-safe programming |
| Supabase | Database and authentication |
| TanStack React Query | Server state management and data fetching |
| React Navigation | Stack and bottom tab navigation |
| Zustand | Local application state management |
| AsyncStorage | Persistent local storage |
| Expo Location | GPS-based check-in |
| Expo Notifications | Local session reminders |
| Expo Image Picker | Profile photo selection and camera access |
| Jest | Automated testing |
| React Native Testing Library | Component and screen testing |
| EAS Build | Android APK generation |
| Git and GitHub | Version control and source code management |

## Navigation Structure

```text
Root Navigator
├── Splash Screen
├── Authentication Stack
│   ├── Login
│   └── Register
└── Main Application
    ├── Bottom Tabs
    │   ├── Sessions
    │   ├── My Bookings
    │   └── Profile
    ├── Session Details
    └── Book Session
```

The Session Details and Book Session screens receive the session ID through typed navigation parameters.

The authentication state determines whether the user sees the authentication screens or the main application.

## State Management

| State | Technology | Purpose |
|---|---|---|
| Authentication | AuthContext | Manages the authenticated user session |
| Sessions | TanStack React Query | Retrieves and caches tutoring sessions |
| Bookings | TanStack React Query | Retrieves bookings and handles booking mutations |
| Search and filters | Zustand | Manages search input and selected category |
| Profile photo | Zustand and AsyncStorage | Stores profile photo information locally |
| Authentication persistence | AsyncStorage | Restores the user session after restarting the application |

## Installation and Setup

### Prerequisites

- Node.js 22.13.0 or higher
- npm
- Expo Go
- Android device or emulator
- Supabase account

### 1. Clone the repository

```bash
git clone https://github.com/cherryrosedalapag-droid/IT313_Dalapag_CherryRose_TutorHub.git
cd IT313_Dalapag_CherryRose_TutorHub
```

Navigate to the TutorHub application folder if necessary. Run the following commands from the directory containing `package.json`.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_publishable_key
```

Use the appropriate Supabase project URL and publishable key.

Do not commit the `.env` file, private credentials, or service-role keys.

### 4. Configure the database

Use the SQL file located in:

```text
supabase/schema.sql
```

The SQL configuration defines the tutoring sessions, bookings, and database access policies.

### 5. Run the application

```bash
npx expo start --clear
```

Scan the QR code using Expo Go on an Android device.

If the local network connection fails, use:

```bash
npx expo start --tunnel
```

## Project Structure

```text
TutorHub/
├── assets/
├── screenshot/
├── src/
│   ├── __tests__/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── theme/
│   ├── types/
│   └── utils/
├── supabase/
│   └── schema.sql
├── .env.example
├── .gitignore
├── App.tsx
├── app.json
├── eas.json
├── package.json
├── tsconfig.json
└── README.md
```

## Backend Integration

TutorHub uses Supabase for authentication and database operations.

### Database Tables

- `sessions` - Stores available tutoring sessions and their schedules, categories, tutors, locations, and descriptions.
- `bookings` - Stores student bookings and check-in status.

Row Level Security policies are used to control access to booking records and protect individual student information.

## Booking Conflict Detection

The application checks for conflicting tutoring schedules before confirming a booking.

Two sessions conflict when they occur on the same day and their scheduled time intervals overlap. Sessions whose start and end times only touch are not considered conflicting.

A conflict warning informs the student about an overlapping session.

## Device Features

### Location-Based Check-In

The application requests location permission and uses the device's GPS to calculate the distance between the student's current location and the tutoring session location.

Check-in is permitted when the student is within 200 meters of the designated location.

### Local Notifications

Students can schedule reminders for their booked tutoring sessions. Scheduled reminders can also be cancelled.

### Profile Photo

Students can manage their profile photo using the device's camera or photo library.

## Android APK

TutorHub has been successfully built using Expo Application Services (EAS Build).

**Build Information**

| Information | Details |
|---|---|
| Platform | Android |
| Build Profile | Preview |
| Build Format | APK |
| Application ID | com.cherryrose.tutorhub |
| Version | 1.0.0 |
| Expo Account | cherry_52 |
| Build Status | Successful |

### Download the Application

[Download TutorHub Android APK](https://expo.dev/accounts/cherry_52/projects/tutorhub-cherryrose/builds/2759bb8f-dea5-44b8-abe5-0b05407bb6d1)

### Installation Instructions

1. Open the APK download link on an Android device.
2. Download the APK file.
3. Allow installation from the selected source if requested.
4. Install TutorHub.
5. Launch the application.

The installed preview APK does not require Expo Go or a running development server.

## Demo Account

A registered student account is required to access the application.

Demo account credentials will be provided after final testing.

## Testing

### TypeScript Validation

```bash
npx tsc --noEmit
```

### Automated Testing

```bash
npm test -- --runInBand
```

### Test Coverage

```bash
npm test -- --coverage
```

The application includes automated tests for utilities, components, and screen behavior.

Final test results will be recorded after verification.

## Debugging Experience

### EAS Build Upload Permission Error

During Android deployment, EAS Build encountered the following Windows permission error:

```text
EPERM: operation not permitted, scandir ...\Temp\WinSAT
```

The Git repository root was incorrectly pointing to the Windows user directory instead of the TutorHub project folder. This caused the build process to scan unrelated files.

The problem was resolved by:

1. Checking the repository root using Git.
2. Initializing Git inside the TutorHub project folder.
3. Verifying that `.env` and `node_modules` were ignored.
4. Running the Android preview build again.

The APK build was successfully completed after correcting the repository location.

## Functionality Log

| Functionality | Video Timestamp | Presented By |
|---|---|---|
| Application introduction | Pending | Cherry Rose Dalapag |
| App icon and splash screen | Pending | Cherry Rose Dalapag |
| Registration and login | Pending | Cherry Rose Dalapag |
| Browse tutoring sessions | Pending | Cherry Rose Dalapag |
| Search and category filtering | Pending | Cherry Rose Dalapag |
| Session details | Pending | Cherry Rose Dalapag |
| Book tutoring session | Pending | Cherry Rose Dalapag |
| Booking conflict detection | Pending | Cherry Rose Dalapag |
| View personal bookings | Pending | Cherry Rose Dalapag |
| Cancel booking | Pending | Cherry Rose Dalapag |
| GPS check-in | Pending | Cherry Rose Dalapag |
| Reminder notifications | Pending | Cherry Rose Dalapag |
| User profile | Pending | Cherry Rose Dalapag |
| Loading, empty, and error states | Pending | Cherry Rose Dalapag |
| Form validation | Pending | Cherry Rose Dalapag |
| Testing and type checking | Pending | Cherry Rose Dalapag |
| APK demonstration | Pending | Cherry Rose Dalapag |
| GitHub repository | Pending | Cherry Rose Dalapag |

## Known Limitations

- Internet connectivity is required for backend operations.
- GPS accuracy depends on the device and surrounding environment.
- Location, camera, and notification features require appropriate device permissions.
- Some native device features may have limitations when using Expo Go.

## Project Links

- **GitHub Repository:** [IT313_Dalapag_CherryRose_TutorHub](https://github.com/cherryrosedalapag-droid/IT313_Dalapag_CherryRose_TutorHub)
- **Android APK:** [Download TutorHub](https://expo.dev/accounts/cherry_52/projects/tutorhub-cherryrose/builds/2759bb8f-dea5-44b8-abe5-0b05407bb6d1)
- **Video Demonstration:** Pending recording and upload

## Project Status

- Application development: Completed
- Android APK build: Successful
- Final device testing: Pending verification
- Application screenshots: Added
- Video demonstration: Pending

---

**Cherry Rose Dalapag**

IT313 - Mobile Programming

University of Science and Technology of Southern Philippines

Villanueva Campus