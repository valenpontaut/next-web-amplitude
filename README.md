# Next.js 12.3.1 with Amplitude Analytics

A basic Next.js application demonstrating integration with Amplitude analytics.

## Technologies

- Next.js 12.3.1
- React 18.2.0
- @amplitude/analytics-browser 2.24.1

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file with your Amplitude API key:
```bash
cp .env.example .env.local
```

3. Update the `NEXT_PUBLIC_AMPLITUDE_API_KEY` in `.env.local` with your actual Amplitude API key.
   - Get your API key from: https://analytics.amplitude.com/
   - Navigate to: Settings > Projects > [Your Project] > API Keys

## Running the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Implemented

### Amplitude Analytics
- **Automatic Tracking:**
  - Session tracking
  - Page view tracking
  - Form interaction tracking
  - File download tracking

- **Manual Tracking:**
  - Custom event tracking
  - User identification
  - User properties

### Pages
- **Home (/)**: Demonstrates custom event tracking and user identification
- **About (/about)**: Shows automatic page view tracking and user properties

## Project Structure

```
.
├── lib/
│   └── amplitude.js          # Amplitude utility functions
├── pages/
│   ├── _app.js               # App initialization with Amplitude
│   ├── index.js              # Home page with tracking examples
│   └── about.js              # About page with tracking examples
├── styles/
│   └── globals.css           # Global styles
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Amplitude Integration

The Amplitude integration is handled in `lib/amplitude.js` with the following functions:

- `initAmplitude()`: Initializes Amplitude (called automatically in _app.js)
- `trackEvent(eventName, eventProperties)`: Tracks custom events
- `identifyUser(userId, userProperties)`: Identifies a user
- `setUserProperties(properties)`: Sets user properties

## Usage Examples

### Track a custom event:
```javascript
import { trackEvent } from '../lib/amplitude';

trackEvent('button_clicked', {
  button_name: 'signup',
  page: 'home'
});
```

### Identify a user:
```javascript
import { identifyUser } from '../lib/amplitude';

identifyUser('user123', {
  email: 'user@example.com',
  plan: 'premium'
});
```

### Set user properties:
```javascript
import { setUserProperties } from '../lib/amplitude';

setUserProperties({
  theme: 'dark',
  language: 'en'
});
```

## Notes

- Amplitude is only initialized on the client side (browser)
- All tracking functions check for browser environment before executing
- Replace `YOUR_AMPLITUDE_API_KEY` with your actual API key in the .env.local file
