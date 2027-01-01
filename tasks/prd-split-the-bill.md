# PRD: Split the Bill

## Introduction

A small web page that splits a restaurant bill evenly between friends. You type the bill, the tip and the number of people, and see what each person pays.

## Goals

- Split a bill plus tip from three inputs
- Make the shares add up to the total, to the cent
- Handle zero people with a friendly message
- Work on a phone

## User Stories

### US-001: Split the math
**Description:** As a user, I want exact shares so that nobody is over or under by a cent.

**Acceptance Criteria:**
- [ ] `split.js` takes the bill, tip percentage and number of people, and returns one share per person
- [ ] The total is the bill plus the tip, rounded to the nearest cent
- [ ] Shares add up exactly to the total and differ by at most 1 cent
- [ ] A bill of 100.00 with 0% tip and 3 people gives 33.34, 33.33, 33.33
- [ ] `npm test` passes

### US-002: Page with three inputs
**Description:** As a user, I want to type the bill, tip and people so that I see what each person pays.

**Acceptance Criteria:**
- [ ] Inputs for bill, tip (%) and number of people
- [ ] Shares are shown on the page
- [ ] With 0 people, a message such as "Add at least one person to split the bill" appears instead of shares
- [ ] At 375px width, nothing scrolls sideways and all inputs are usable
- [ ] Verify in browser at http://localhost:4173

## Functional Requirements

- FR-1: The page must accept a bill amount, a tip percentage and a number of people.
- FR-2: The page must show each person's share with two decimals.
- FR-3: Leftover cents must go one each to the first people in the list.
- FR-4: When the number of people is 0, the page must show a friendly message and no shares.

## Non-Goals

- No uneven or per-item splitting
- No accounts, payments, saved history or sharing
- No currency selection or separate tax field

## Technical Considerations

- Plain HTML, CSS and JavaScript with no libraries
- Math in `split.js`; page in `index.html`, `app.js` and `style.css`
- Do the math in whole cents to avoid floating-point rounding errors

## Success Metrics

- All acceptance criteria above pass

## Open Questions

- Assumed: the tip is a percentage, and tax is already in the bill. Is that right?
