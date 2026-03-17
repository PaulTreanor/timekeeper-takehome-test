# Decisions

**Added dependencies**


**Code Quality**
- I kept all code immutable, so `const` instead of `let` for more predictable code. 
- Maybe a bit overkill for this assignment but I separated out the validition method in AccountForm to the `validators.ts` file just to show that it's easier to test pure business logic and it also makes the code tidier. 
- Created new the `input.tsx` component because I wanted input boxes to be able to handle showing validation errors and that code needed to be reused. 
- In `accountForm.tsx` I kept the form fields in a single useState object instead of 3 separate useStates. For a more complex form or maybe a form where the fields change dependending on logic having a useState for each field is a bit untenable. It also makes resetting the fields at once a lot easier if you need that funcitonality.
- **types in type file**


**Testing**

Test can be run with:

```
npm run test
```

Tests are React Testing Library component tests with Vitest which are quite cheap to write especially with AI.

If I had more time it might be valuable to write a few E2E tests with something like Playwright just for more confidence that future changes won't break anything. 


**UX details**
- Added toast notifications using the `react-hot-toast` package so users can get feedback on account creation and transactions succeeding or failing. 
- The new accounts form has validation that shows the user why they couldn't create an account when they click submit. An alternative approach might be to show the validation errors onBlur for each field and disable the submit button until the inputs are valid, this stop a user from scrolling back to find the error if it's a very long form but for this small form my approach is reasonable. 
- Changed step in input fields for money from 0.01 to 1. Small detail but £0.01 seemed like too small of an increment for a banking app.










