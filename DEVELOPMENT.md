# Development Notes

## Architecture Decisions

### State Management
- Used Context API for auth state instead of Redux since the app has minimal global state
- Each page manages its own local state for forms
- Custom `useFormState` hook helps reduce boilerplate for form handling

### Component Structure
- Separated PalmeraForm and PalmeraCard to avoid massive component files
- LoadingSpinner extracted for reusability
- Protected routes as a custom component rather than a higher-order component

### Validation
- Centralized validation logic in `utils/validators.js`
- Firebase error codes mapped to user-friendly Spanish messages
- Client-side validation before sending to Firebase

### Data Flow
- Dashboard fetches all palmeras on mount with `useEffect`
- Form submission triggers a fresh data load to keep UI in sync
- No real-time listeners yet - simple refetch approach works for scale needed

## Known Limitations

1. No pagination - loads all palmeras at once
2. No search/filter functionality yet
3. Image validation is basic (just tries to load and hides on error)
4. No offline support
5. No caching strategy

## Future Improvements

- Add pagination to palmeras list
- Implement real-time listeners with Firestore instead of refetch
- Add search/filter capabilities
- Improve image upload instead of just URL
- Add user profile page
- Implement product ratings/comments
- Add to cart functionality

## Performance Notes

- React.StrictMode helps catch bugs during development
- No major performance issues expected given the data scale
- Consider implementing virtual scrolling if palmeras list grows significantly

## Testing

- Manual testing covers main user flows
- Would benefit from unit tests on validators
- E2E tests needed for auth flows

## Firebase Setup

Ensure your Firestore has:
- Collection: `palmeras`
  - Fields: nombre, descripcion, precio, cantidad, tipoPalmera, altura, imagenUrl, fechaCreacion
- Authentication enabled for email/password
