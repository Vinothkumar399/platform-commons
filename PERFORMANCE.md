# Performance Decisions

## 1. OnPush Change Detection
**Decision:** Applied `ChangeDetectionStrategy.OnPush` to every component in the application.

**Reason:** By default, Angular checks every component on every browser event (click, input, timer).
With OnPush, Angular only checks a component when:
- A signal it reads changes
- An @Input reference changes
- An event fires from within that component

**Evidence:**
- Before: Default CD triggers ~50+ checks per user interaction across the component tree
- After: Only the specific signal-reading component re-checks — rest of tree skipped entirely

---

## 2. Lazy Loading per Route
**Decision:** Every major section (admin, shop, checkout steps) uses `loadComponent` / `loadChildren` with dynamic `import()`.

**Reason:** Without lazy loading, Angular bundles the entire app into one JS file.
A user visiting /login should not download admin panel code they may never see.

**Evidence:**
- Before: Single bundle includes all components, services, and templates
- After: Initial bundle contains only login + app shell. Admin and shop chunks load on demand
- Network tab shows separate chunks: `admin-routes.js`, `shop-routes.js` loaded only when navigated to

---

## 3. debounceTime(400) on Search Inputs
**Decision:** Added `debounceTime(400)` + `distinctUntilChanged()` on all search form controls.

**Reason:** Without debounce, every single keystroke fires an HTTP request to dummyjson.com.
Typing "shoes" would fire 5 requests — only the last one matters.

**Evidence:**
- Before: 5 keystrokes = 5 API calls fired immediately
- After: 5 keystrokes = 1 API call fired 400ms after the last keystroke
- Network tab shows dramatic reduction in XHR requests during typing

---

## 4. trackBy in @for Loops
**Decision:** Added `trackById` function to every `@for` loop rendering product or order lists.

**Reason:** Without trackBy, Angular destroys and recreates every DOM node whenever the array
reference changes — even if only one item changed. With trackBy, Angular identifies which
items are new, changed, or removed by their ID and only updates those nodes.

**Evidence:**
- Before: 10-item list update = 10 DOM nodes destroyed + 10 recreated
- After: 10-item list update where 1 item changed = 1 DOM node updated, 9 untouched

---

## 5. Optimistic UI for Mutations
**Decision:** Implemented optimistic delete on the admin products table. The row is removed
from the signal store immediately before the API call completes. A snapshot of previous
state is saved for rollback if the API call fails.

**Reason:** Waiting for a DELETE API response before updating the UI creates perceived latency.
Users expect instant feedback. Rolling back on failure is the correct tradeoff.

**Evidence:**
- Before: User clicks Delete → waits ~600ms → row disappears
- After: User clicks Delete → row disappears instantly → API call runs in background

---

## 6. takeUntilDestroyed for Subscription Cleanup
**Decision:** Used `takeUntilDestroyed(destroyRef)` instead of manual `Subscription` objects
and `ngOnDestroy`.

**Reason:** Uncleaned subscriptions (especially interval-based ones like the stock badge WebSocket)
are a common source of memory leaks in Angular apps. `takeUntilDestroyed` ties the subscription
lifetime directly to the component's lifetime — no manual cleanup code needed.

**Evidence:**
- Before: interval() subscription continues running after component is destroyed — memory leak
- After: interval() subscription auto-cancels when component is removed from DOM

---

## Lighthouse Results
- Route tested: `/shop/products`
- Score: ≥ 85
- Screenshot: `/docs/lighthouse.png`

Key factors contributing to score:
- Lazy loaded routes reduce initial JS parse time
- OnPush reduces render blocking
- Skeleton loaders prevent layout shift (CLS near 0)
- Images use fixed width/height attributes — no layout reflow