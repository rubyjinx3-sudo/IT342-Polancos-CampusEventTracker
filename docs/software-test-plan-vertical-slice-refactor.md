# Software Test Plan

## Project Information
- Project: Campus Event Tracker
- Group: Group 5 - Polancos
- Branch: `feature/vertical-slice-refactor`
- Objective: Validate that the backend, web frontend, and mobile application remain functional after the vertical-slice refactor.

## Scope
This test plan covers the following implemented functional areas:
- User registration
- User login
- Student dashboard and event browsing
- Event detail viewing
- Event registration and cancellation
- Admin or organizer event management
- User profile viewing and profile updates
- Mobile login, registration, dashboard, and profile flows

## Refactored Module Structure

### Backend
- `features/auth`
- `features/events`
- `features/users`
- `shared/config`
- `shared/exception`

### Web
- `features/auth`
- `features/events`
- `features/organizer`
- `features/profile`
- `shared/components`
- `shared/config`
- `shared/context`
- `shared/services`

### Mobile
- `features/auth`
- `features/events`
- `features/profile`
- `shared/config`

## Test Environment
- Backend: Spring Boot, Maven, JUnit
- Web: React, `react-scripts`
- Mobile: Android/Kotlin, Gradle wrapper
- OS used during verification: Windows

## Functional Requirements Coverage Matrix

| ID | Requirement | Backend | Web | Mobile | Test Type |
|---|---|---|---|---|---|
| FR-01 | User can register an account | Yes | Yes | Yes | Manual + backend validation |
| FR-02 | User can log in with valid credentials | Yes | Yes | Yes | Manual + backend validation |
| FR-03 | Invalid login is rejected | Yes | Yes | Yes | Manual + backend validation |
| FR-04 | Student can view dashboard events | Yes | Yes | Yes | Manual |
| FR-05 | Student can open event details | Yes | Yes | N/A | Manual |
| FR-06 | Student can register for an event | Yes | Yes | Yes | Manual |
| FR-07 | Student can cancel an event registration | Yes | Yes | N/A | Manual |
| FR-08 | Admin or organizer can view managed events | Yes | Yes | N/A | Manual |
| FR-09 | Admin or organizer can create or update events | Yes | Yes | N/A | Manual |
| FR-10 | User can view profile data | Yes | Yes | Yes | Manual |
| FR-11 | User can update profile information | Yes | Yes | N/A | Manual |
| FR-12 | Event metadata normalization and validation still works | Yes | N/A | N/A | Automated |

## Manual Test Cases

### TC-01 Register Student Account
- Preconditions: User is logged out.
- Steps:
  1. Open the register screen.
  2. Enter full name, email, and password.
  3. Submit the form.
- Expected Result:
  - Account is created successfully.
  - User can continue to the login flow.

### TC-02 Login with Valid Credentials
- Preconditions: Registered user exists.
- Steps:
  1. Open login screen.
  2. Enter valid email and password.
  3. Submit the form.
- Expected Result:
  - User is authenticated.
  - Student is routed to dashboard.
  - Admin or organizer is routed to admin page.

### TC-03 Reject Invalid Login
- Preconditions: User is logged out.
- Steps:
  1. Open login screen.
  2. Enter invalid credentials.
  3. Submit the form.
- Expected Result:
  - Login is rejected.
  - Error message is displayed.

### TC-04 Browse Dashboard Events
- Preconditions: Student user is logged in.
- Steps:
  1. Open dashboard.
  2. Search and apply category, date, and department filters.
- Expected Result:
  - Event list loads.
  - Filtering updates the event list correctly.

### TC-05 View Event Details
- Preconditions: Student user is logged in.
- Steps:
  1. Open an event from the dashboard.
- Expected Result:
  - Event title, date, time, location, and description are displayed.

### TC-06 Register for Event
- Preconditions: Student user is logged in and not already registered.
- Steps:
  1. Open event detail page.
  2. Click register.
- Expected Result:
  - Registration succeeds.
  - Success state is shown on dashboard.

### TC-07 Cancel Registration
- Preconditions: Student user is already registered for an event.
- Steps:
  1. Open event detail page.
  2. Click cancel registration.
- Expected Result:
  - Registration is removed.
  - Event no longer appears as registered.

### TC-08 Manage Events as Admin or Organizer
- Preconditions: Admin or organizer user is logged in.
- Steps:
  1. Open admin page.
  2. Create a new event.
  3. Edit an existing event.
  4. View registrations for an event.
- Expected Result:
  - Event data is saved.
  - Registrations panel loads correctly.

### TC-09 View and Update Profile
- Preconditions: User is logged in.
- Steps:
  1. Open profile page.
  2. Update full name and optionally password or avatar.
  3. Save changes.
- Expected Result:
  - Profile changes persist.
  - Updated data is reflected in the session.

### TC-10 Mobile Login and Dashboard
- Preconditions: Android environment available.
- Steps:
  1. Open mobile app.
  2. Log in.
  3. Open dashboard.
  4. Open profile.
- Expected Result:
  - Authentication succeeds.
  - Dashboard and profile data load correctly.

## Automated Test Cases

### AT-01 User Factory Test
- File: `backend/src/test/java/com/lab2/authsystem/features/auth/support/UserFactoryTest.java`
- Purpose: Verifies user object creation from registration input.

### AT-02 Event Category Resolver Test
- File: `backend/src/test/java/com/lab2/authsystem/features/events/service/EventCategoryResolverTest.java`
- Purpose: Verifies event titles resolve to expected categories.

### AT-03 Event Metadata Service Test
- File: `backend/src/test/java/com/lab2/authsystem/features/events/service/EventMetadataServiceTest.java`
- Purpose: Verifies default event metadata is normalized correctly.

### AT-04 Event Validation Service Test
- File: `backend/src/test/java/com/lab2/authsystem/features/events/service/EventValidationServiceTest.java`
- Purpose: Verifies validation rules for event scheduling and content.

## Test Execution Procedure
1. Run backend tests with `mvn test`.
2. Build the web app with `npm.cmd run build`.
3. Build the mobile app with `.\gradlew.bat assembleDebug` when Java 21 is available.
4. Execute manual end-to-end flows for student and admin accounts.
5. Record screenshots, logs, and failures for the regression report.

## Pass or Fail Criteria
- Pass if all backend automated tests succeed.
- Pass if the web app builds successfully.
- Pass if manual user flows complete without regressions.
- Fail if any refactored module breaks routing, imports, compilation, validation, or feature behavior.
