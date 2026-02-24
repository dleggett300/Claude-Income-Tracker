# Freelance Income Tracker — Project Brief

## What We're Building
A React web app for tracking freelance income across multiple service types. It needs to work well on both desktop and mobile (phone). Dark mode UI throughout.

---

## Core Concept
The user logs jobs they've completed. Each job is an entry that contains a date, one or more services performed, and optionally some custom line items. The app sums everything up automatically.

---

## Data Model

### Entry
- `date` — date the work was performed (defaults to today)
- `services` — array of selected services from a pre-set list (each has a name and fixed dollar rate)
- `otherItems` — array of custom line items, each with a `description` (string) and `amount` (number)
- `total` — auto-calculated sum of all selected service rates + all other item amounts
- `notes` — optional freetext field (e.g. "Rush job for client X") saved with the entry

### Service (pre-set list)
- `id` — unique identifier
- `name` — display name (e.g. "Flat-Lay Photo")
- `rate` — fixed dollar amount (e.g. 150)

The service list is user-editable via a Settings screen. Start with ~3 placeholder services for development.

---

## Key Behaviors
- Selecting a service checkbox immediately adds its rate to the running total
- Deselecting removes it from the total
- Multiple "Other" line items can be added per entry
- The same service CAN appear in separate entries on the same day (each entry is its own record)
- No quantity multipliers — every service is a flat on/off checkbox with a fixed rate
- If a user needs a one-off rate, they use the "Other" section instead of overriding a preset

---

## Screens / Views

### 1. Entry Form
- Date picker (defaults to today)
- Checklist of pre-set services (checkbox + name + rate shown for each)
- "Other" section: button to add a custom line item (description input + dollar amount input); multiple allowed
- Live-updating total display
- Submit button to save the entry

### 2. History / Log
- Simple chronological list of saved entries
- Each entry shows: date, services used, any other items, and total
- Delete and edit capability per entry
- CSV export button (downloads all entries formatted for Apple Numbers, includes Notes column)
- Notes shown per entry when present

### 3. Settings
- Manage the pre-set service list: add, rename, reorder, delete, change rates
- Changes reflect immediately in the entry form

---

## Tech Stack
- React (functional components + hooks)
- Tailwind CSS for styling
- localStorage for persistence (no backend)
- Single-page app, no routing library needed — use simple state to switch between views

---

## Build Order (Step by Step)
Build and verify each step before moving to the next.

1. **Bare bones entry form** — date picker, 3 hardcoded placeholder services as checkboxes, live-updating total. No saving yet.
2. **"Other" line items** — add custom description + amount inputs, multiple addable, included in live total.
3. **Save + history list** — Submit saves entry to localStorage, history renders below the form.
4. **Delete + edit** — remove entries or tap to edit and resubmit.
5. **Settings screen** — manage service list (add, rename, reorder, change rates).
6. **CSV export + notes field** — Add optional per-entry notes input (shown in history, exported as its own column). Download all entries as CSV with columns: Date, Services, Services Total, Other Items, Other Total, Notes, Total — formatted for Apple Numbers.
7. **Polish + mobile optimization** — dark mode refinement, touch targets, spacing, mobile layout.

---

## Notes
- Always start at Step 1 and do not skip ahead
- Keep components small and focused
- The user will review and test each step before approving the next
- Do not add features beyond the current step's scope
