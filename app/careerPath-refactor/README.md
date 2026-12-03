# CareerPath refactor

## Folder placement

Copy this `careerPath` folder into your existing Next.js route location.

For example:
- `app/careerPath/page.tsx`
- `app/careerPath/components/StepOne.tsx`
- `app/careerPath/components/StepTwo.tsx`
- `app/careerPath/components/StepThree.tsx`
- `app/careerPath/components/StepFour.tsx`
- `app/careerPath/components/Navigation.tsx`
- `app/careerPath/components/types.ts`

If your existing route folder uses a different capitalization/path, keep that path and copy the files into it.

## Notes
- The API endpoint remains `/api/career-predict`.
- The four steps are extracted into separate components.
- Navigation is also extracted into its own component.
- The form state and API submission stay in `page.tsx`.
- Generate AI Roadmap disables after generation for the same form values; changing any form option enables it again.
- Existing Tailwind styling and option text are retained, with the mobile layout wrapper set to `items-start` and `overflow-x-hidden`.
