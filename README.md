# First Responder Wellness App

A mobile-first wellness application designed specifically for first responders (firefighters, paramedics, law enforcement) to track their mental health, complete assessments, log critical incidents, and access support resources.

Built with **Angular 19**, **Ionic 8**, and **Capacitor** for cross-platform deployment (iOS, Android, Web).

## Features

### Dashboard
- Personalized welcome with wellness score overview
- Quick action buttons for common tasks
- Recent alerts and notifications
- Upcoming assessments and events

### Assessments
- Multiple assessment types (Weekly Check-in, Annual PAC, Stress Impact)
- Various question formats (scale, multiple choice, yes/no, checkbox, text)
- Progress tracking with visual indicators
- Assessment history with scores

### Resources
- 24/7 Crisis support hotlines (988, Safe Call Now, COPLINE, Fire/EMS)
- Department support programs (Peer Support, EAP, Chaplain Services)
- Searchable resource library (articles, videos, tools, programs)
- Featured resources carousel

### Incident Log
- Log critical incidents with date/time
- Categorize by incident type (fatality, trauma, pediatric, etc.)
- Personal impact level tracking
- Request follow-up support option
- Incident history with status tracking

### Profile
- User information and badge details
- Wellness statistics and achievements
- Notification preferences
- App settings (dark mode, biometric lock)
- Privacy and security options

## Tech Stack

- **Frontend**: Angular 19 (Standalone Components)
- **UI Framework**: Ionic 8
- **Mobile**: Capacitor
- **Styling**: SCSS with iOS design language
- **Icons**: Ionicons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/jorosco55/wellness-app.git
cd wellness-app

# Install dependencies
npm install

# Start development server
npm run start
```

The app will be available at `http://localhost:4200`

### Building for Production

```bash
npm run build
```

### Mobile Development

```bash
# Add iOS platform
npx cap add ios

# Add Android platform
npx cap add android

# Sync changes to native projects
npx cap sync

# Open in Xcode
npx cap open ios

# Open in Android Studio
npx cap open android
```

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── dashboard/          # Home screen with overview
│   │   ├── assessment/         # Assessment list
│   │   ├── assessment-questions/  # Assessment flow
│   │   ├── resources/          # Support resources
│   │   ├── incident-log/       # Incident logging
│   │   └── profile/            # User profile & settings
│   ├── tabs/                   # Tab navigation layout
│   ├── app.config.ts           # App configuration
│   ├── app.routes.ts           # Route definitions
│   └── app.ts                  # Root component
├── index.html
└── styles.scss                 # Global styles
```

## Screenshots

*Coming soon*

## Contributing

This project is designed for first responder wellness programs. Contributions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with support for first responder mental health initiatives
- Crisis hotline information provided for educational purposes
- Designed with input from wellness coordinators and peer support specialists
