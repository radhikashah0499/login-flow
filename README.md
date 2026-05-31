# Login Flow - Figma to React Assignment

A multi-step account creation flow built with React, TypeScript, Vite, and Tailwind CSS. The project converts the provided Figma design into a working frontend experience with realistic validation, interaction states, and a polished success flow.

## Submission

- Live deployed URL: https://login-flow-neon.vercel.app
- GitHub repository: https://github.com/radhikashah0499/login-flow

## Tech Stack

| Tool | Purpose |
| --- | --- |
| React + TypeScript | Component-based UI with type-safe props and state |
| Vite | Fast local development and production build tooling |
| Tailwind CSS | Utility-first styling for spacing, layout, typography, and states |
| Lucide React | Lightweight icons for account type, password visibility, and success states |

## Features

- Multi-step account creation flow
- Personal and business account type selection
- Mobile number entry with country code selector
- OTP verification screen with auto-focus, paste support, resend feedback, and loading state
- First name and last name form with validation
- Password and confirm password fields with show/hide controls
- Progress indicator across the signup journey
- Success modal with account summary
- Responsive two-panel layout matching the Figma direction
- Hover, focus, active, disabled, loading, and error states
- Subtle transitions for progress, controls, and modal appearance

## User Flow

```text
Account Type -> Phone Number -> OTP Verification -> Name -> Password -> Success Modal
```

The demo OTP is:

```text
1234
```

## Architecture

```text
src/
├── App.tsx                  # Root component; owns flow state and form data
├── main.tsx                 # React entry point
├── types.ts                 # Shared Step, AccountType, and FormData types
├── index.css                # Tailwind imports and global styles
└── components/
    ├── Layout.tsx           # Main responsive shell with illustration and form panel
    ├── ProgressBar.tsx      # Animated progress indicator
    ├── Illustration.tsx     # Decorative SVG illustration
    ├── StepButtons.tsx      # Reusable Back / Continue button row
    ├── FormInput.tsx        # Reusable text input with validation message
    ├── PasswordField.tsx    # Password input with visibility toggle
    ├── AccountTypeStep.tsx  # Account type selection step
    ├── PhoneStep.tsx        # Phone number and country selector step
    ├── OtpStep.tsx          # OTP entry and verification step
    ├── NameStep.tsx         # Name collection step
    ├── PasswordStep.tsx     # Password creation step
    └── SuccessModal.tsx     # Final confirmation modal
```

## State Management

The app uses local React state because the flow is small and contained.

`App.tsx` stores:

- `step`: the current screen in the signup flow
- `form`: the accumulated form data across all steps

Each step receives only the data and callbacks it needs through props. Step-level UI state, such as touched fields, dropdown visibility, OTP loading, and password visibility, stays inside the relevant component.

## Validation

- Account type must be selected before continuing
- Phone number must contain at least 7 digits
- OTP must contain 4 digits and match the demo OTP, `1234`
- First name and last name are required
- Password must be at least 6 characters
- Confirm password must match the password

Validation feedback is shown inline and appears after blur or when the user attempts to continue with invalid data.

## Interaction States

- Inputs use focus borders for clear keyboard and mouse interaction
- Buttons include hover and active states
- Disabled buttons communicate unavailable actions
- OTP verification shows a loading spinner before advancing
- Error states use red borders and inline helper text
- OTP inputs auto-advance, support backspace navigation, and allow pasting a complete code
- The success modal fades and scales in over a blurred backdrop

## Design Decisions

- Used small, focused components to keep the Figma sections easy to map to code
- Kept form state in `App.tsx` for predictable step-to-step data flow
- Avoided a form library because the validation rules are simple and local
- Used Tailwind CSS to keep layout and visual states close to the JSX
- Used a hardcoded OTP to simulate verification without backend dependencies

## Running Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Building for Production

```bash
npm run build
npm run preview
```

## Deployment

This app can be deployed on Vercel, Netlify, or any static hosting provider.

Recommended Vercel settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
