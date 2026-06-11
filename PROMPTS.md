# AI Prompts Used

## Claude — Platform Commons Assignment

### Task 1
**Prompt:** "Build AuthService with Angular Signals, mock JWT, sessionStorage persistence"
**My decision:** Used `btoa()` instead of SHA-256 for password hashing to keep it simple and explainable.

### Task 2
**Prompt:** "Build product table with optimistic delete and live stock badge using interval"
**My decision:** Used BehaviorSubject-style signal store instead of NgRx — team is small, NgRx overhead not justified.

### Task 3
**Prompt:** "Build cart service with localStorage persistence using signals"
**My decision:** Kept CartService logic pure — no side effects inside signal updates, persist() called explicitly.


# Performance Decisions

## 1. OnPush Change Detection
Applied to every component. Angular skips checking the component tree
unless a signal updates or an event fires from that component.
Before: Default CD checks every component on every browser event.
After: Only signal-reading components re-check when signals change.

## 2. Lazy Loading per Route
Each module (admin, shop, checkout steps) uses loadComponent/loadChildren.
Before: Entire app bundle loads upfront.
After: Initial bundle reduced — only login loads on first visit.

## 3. debounceTime(400) on Search
Without debounce, every keystroke fires an HTTP request.
Before: 10 keystrokes = 10 API calls.
After: 10 keystrokes = 1 API call after 400ms pause.

## 4. trackBy in @for loops
Prevents Angular from destroying and recreating DOM nodes on list updates.
Before: Full DOM re-render on any list change.
After: Only changed items update in the DOM.

## 5. Optimistic UI for Delete
Remove item from signal store immediately, rollback on API error.
Before: User waits for API response before seeing change.
After: UI feels instant — no perceived latency.


# Platform Commons — Angular Frontend Assignment

## Setup Instructions
```bash
npm install
ng serve
```
Navigate to http://localhost:4200

## Test Credentials
| Role  | Email | Password |
|-------|-------|----------|
| Admin | admin1@test.com | admin123 |
| Admin | admin2@test.com | admin456 |
| User  | user1@test.com  | user123  |
| User  | user2@test.com  | user456  |

## Architecture Decisions
- Standalone components throughout — no NgModules
- Angular Signals for auth and cart state — lighter than NgRx for this scale
- inject() function used everywhere — no constructor injection
- OnPush on all components — justified in code comments

## Known Limitations
- Passwords use btoa() mock hashing — not production-safe
- WebSocket is simulated via interval()
- Order data is mock only — no real backend