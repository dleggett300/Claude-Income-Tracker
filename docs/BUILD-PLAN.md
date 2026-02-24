# Build Plan

## Build Order (Step by Step)

Build and verify each step before moving to the next.

1. **Bare bones entry form** — date picker, 3 hardcoded placeholder services as checkboxes, live-updating total. No saving yet.
2. **"Other" line items** — add custom description + amount inputs, multiple addable, included in live total.
3. **Save + history list** — Submit saves entry to localStorage, history renders below the form.
4. **Delete + edit** — remove entries or tap to edit and resubmit.
5. **Settings screen** — manage service list (add, rename, reorder, change rates).
6. **CSV export + notes field** — Add optional per-entry notes input (shown in history, exported as its own column). Download all entries as CSV with columns: Date, Services, Services Total, Other Items, Other Total, Notes, Total — formatted for Apple Numbers.
7. **Polish + mobile optimization** — dark mode refinement, touch targets, spacing, mobile layout.
