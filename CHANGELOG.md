# CHANGELOG

## [2.1.0] - 2024 Jan 15

### Changed
- Refactored Dashboard component to separate concerns
- Extracted PalmeraForm and PalmeraCard into separate components
- Improved form state management with custom hook
- Better error handling with error banner UI
- Simplified About page documentation

### Added
- `useFormState` custom hook for form handling
- `validators.js` utility for input validation
- LoadingSpinner component for reusable loading states
- Error messages with proper Firebase error mapping
- .env.example file with required variables

### Fixed
- Inconsistent error messaging across forms
- Poor loading state experience in protected routes
- Duplicate form reset logic

## [2.0.0] - 2024 Jan 10

### Added
- User authentication with Firebase
- Protected routes with role checking
- CRUD operations for palmeras inventory
- Real-time data sync with Firestore
- Dashboard with inventory management
- Responsive UI design

### Changed
- Migrated to modern React patterns (hooks-only)
- Updated styling for better UX
- Improved form validation logic

## [1.0.0] - 2024 Jan 5

### Added
- Initial project setup
- Basic authentication flow
- Dashboard scaffolding
- Core styling structure
