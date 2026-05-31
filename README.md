# Elderly Support Platform

A comprehensive web application connecting elderly people with volunteers, medical helpers, and service providers. Features medicine reminders, video calling, emergency alerts, pension guides, and assistance requests.

## Features

### Core Features
- **User Management**: Registration and authentication for 4 roles (elderly, volunteers, medical helpers, service providers)
- **Medicine Reminders**: Set and receive notifications for medicine schedules
- **Emergency Alerts**: Send immediate alerts to nearby volunteers and medical helpers with location
- **Video Calling**: Real-time video/audio communication between users (Socket.IO integration)
- **Assistance Requests**: Post requests for services (grocery, medical, household, tech support)
- **Helpful Guides**: Curated information on pensions, benefits, health, technology, and legal matters
- **Real-time Notifications**: Live updates for all activities

### Technical Architecture

#### Backend (Node.js + Express + TypeScript + MongoDB)
- RESTful API with comprehensive endpoints
- JWT-based authentication
- Role-based access control
- Socket.IO for real-time communication
- Mongoose ODM for MongoDB
- Request validation with express-validator
- Password hashing with bcryptjs
- CORS and security headers with Helmet

#### Frontend (React + Material-UI + TypeScript)
- Responsive Material-UI components
- State management with Zustand
- React Router for navigation
- Axios for API communication
- Real-time notifications
- Beautiful and accessible UI

## Project Structure

```
elderly-support-platform/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── AuthController.ts
│   │   │   ├── MedicineController.ts
│   │   │   ├── EmergencyController.ts
│   │   │   ├── VideoCallController.ts
│   │   │   ├── AssistanceController.ts
│   │   │   ├── GuideController.ts
│   │   │   └── NotificationController.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── MedicineReminder.ts
│   │   │   ├── EmergencyAlert.ts
│   │   │   ├── VideoCall.ts
│   │   │   ├── AssistanceRequest.ts
│   │   │   ├── Guide.ts
│   │   │   └── Notification.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── medicineRoutes.ts
│   │   │   ├── emergencyRoutes.ts
│   │   │   ├── videoCallRoutes.ts
│   │   │   ├── assistanceRoutes.ts
│   │   │   ├── guideRoutes.ts
│   │   │   └── notificationRoutes.ts
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   ├── index.ts (Main server)
│   │   └── .env
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── LoginPage.tsx
    │   │   ├── RegisterPage.tsx
    │   │   ├── DashboardPage.tsx
    │   │   ├── EmergencyPage.tsx
    │   │   ├── AssistancePage.tsx
    │   │   └── GuidesPage.tsx
    │   ├── components/
    │   │   └── Layout.tsx
    │   ├── store/
    │   │   └── authStore.ts
    │   ├── api/
    │   │   └── index.ts
    │   ├── App.tsx
    │   └── main.tsx
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    └── vite.config.ts
```

## Installation

### Prerequisites
- Node.js 18+
- MongoDB 5.0+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/elderly-support
JWT_SECRET=your_secret_key_here
```

Run backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Run frontend:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`
The backend API will be at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Medicine Reminders
- `POST /api/medicine` - Create reminder
- `GET /api/medicine` - Get all reminders
- `PUT /api/medicine/:id` - Update reminder
- `DELETE /api/medicine/:id` - Delete reminder

### Emergency Alerts
- `POST /api/emergency` - Create alert
- `GET /api/emergency` - Get all open alerts
- `GET /api/emergency/user/alerts` - Get user's alerts
- `PUT /api/emergency/:id/acknowledge` - Acknowledge alert
- `PUT /api/emergency/:id/resolve` - Resolve alert

### Video Calls
- `POST /api/calls` - Initiate call
- `PUT /api/calls/:id/accept` - Accept call
- `PUT /api/calls/:id/end` - End call
- `PUT /api/calls/:id/reject` - Reject call
- `GET /api/calls/history/all` - Get call history

### Assistance Requests
- `POST /api/assistance` - Create request
- `GET /api/assistance/open/requests` - Get open requests
- `GET /api/assistance/user/requests` - Get user's requests
- `PUT /api/assistance/:id/accept` - Accept request
- `PUT /api/assistance/:id/complete` - Complete request
- `PUT /api/assistance/:id/cancel` - Cancel request

### Guides
- `GET /api/guides` - Get all guides
- `GET /api/guides?category=pension` - Get guides by category
- `GET /api/guides/:id` - Get guide by ID
- `POST /api/guides` - Create guide (protected)
- `PUT /api/guides/:id` - Update guide (protected)
- `DELETE /api/guides/:id` - Delete guide (protected)

### Notifications
- `GET /api/notifications` - Get all notifications
- `GET /api/notifications/unread/count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read/all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

## User Roles

1. **Elderly Person**: Main user who can create assistance requests, emergency alerts, and receive medicine reminders
2. **Volunteer**: Can respond to emergency alerts and assistance requests
3. **Medical Helper**: Specialized volunteer with medical expertise
4. **Service Provider**: Offers services like grocery shopping, household help, etc.

## Key Technologies

### Backend
- **Express.js**: Web framework
- **TypeScript**: Type-safe JavaScript
- **MongoDB**: NoSQL database
- **Mongoose**: ODM
- **Socket.IO**: Real-time communication
- **JWT**: Authentication
- **bcryptjs**: Password hashing

### Frontend
- **React 18**: UI library
- **Material-UI**: UI component library
- **TypeScript**: Type-safe JavaScript
- **Zustand**: State management
- **Axios**: HTTP client
- **React Router**: Navigation
- **Vite**: Build tool

## Security Features

- JWT-based authentication with expiration
- Password hashing with bcrypt (10 salt rounds)
- Role-based access control (RBAC)
- CORS protection
- Helmet.js security headers
- Request validation
- Protected routes

## Performance Considerations

- Database indexing on frequently queried fields
- Pagination support for list endpoints
- Real-time updates via Socket.IO reduce polling
- Zustand for efficient state management
- Lazy loading in frontend routes
- Material-UI optimization with code splitting

## Future Enhancements

1. **Advanced Video Conferencing**: WebRTC integration for high-quality calls
2. **SMS Notifications**: Twilio integration for SMS reminders
3. **Geolocation Services**: More precise location-based matching
4. **AI Recommendations**: ML-based volunteer/provider matching
5. **Mobile App**: React Native application
6. **Payment Integration**: Stripe for payments when needed
7. **Admin Dashboard**: Analytics and user management
8. **Multi-language Support**: i18n implementation
9. **Accessibility**: WAI-ARIA enhancements

## Testing

Backend tests:
```bash
cd backend
npm test
```

Frontend tests:
```bash
cd frontend
npm test
```

## Deployment

### Backend (Heroku/Railway)
```bash
npm run build
npm start
```

### Frontend (Vercel/Netlify)
```bash
npm run build
```

## License

MIT License

## Contributing

Contributions are welcome! Please submit pull requests with:
- Clear description of changes
- Updated documentation
- Tests for new features
- TypeScript types for all code

## Support

For issues or questions, please create an issue in the repository.
