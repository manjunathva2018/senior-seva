# Architecture & Design Document

## System Overview

The Elderly Support Platform is a full-stack web application with clear separation of concerns using N-tier architecture.

```
┌─────────────────────────────────────────────────────┐
│                  Client Layer                        │
│  React Components → Material-UI → State Management   │
└──────────────────┬──────────────────────────────────┘
                   │ HTTP/WebSocket
┌──────────────────┴──────────────────────────────────┐
│              API Gateway / Server                    │
│         Express.js + Socket.IO (Node.js)            │
└──────────────────┬──────────────────────────────────┘
                   │
        ┌──────────┼──────────┐
        │          │          │
┌───────▼──────┐ ┌─┴────────┐ │
│  Business    │ │ Real-time │ │
│   Logic      │ │ Events    │ │
│ Controllers  │ │ Socket.IO │ │
└───────┬──────┘ └───────────┘ │
        │                       │
┌───────▼───────────────────────┴──────┐
│         Data Access Layer             │
│  Models + Mongoose ODM               │
│  (Validation, Hooks, Queries)        │
└───────┬──────────────────────────────┘
        │
┌───────▼──────────────────────────────┐
│       Database Layer                  │
│  MongoDB Collections & Indexes        │
└──────────────────────────────────────┘
```

## Backend Architecture

### 1. Entry Point (src/index.ts)
- Express app initialization
- MongoDB connection
- Socket.IO setup
- Middleware configuration
- Route registration
- Error handling

### 2. Controllers (7 Files)
Business logic layer handling requests:

| Controller | Responsibilities |
|-----------|------------------|
| **AuthController** | Registration, Login, Profile management |
| **MedicineController** | Create/update/delete medicine reminders |
| **EmergencyController** | Emergency alerts, acknowledgment, resolution |
| **VideoCallController** | Call initiation, acceptance, termination |
| **AssistanceController** | Request management, acceptance, completion |
| **GuideController** | CRUD operations for guides |
| **NotificationController** | Notification management |

### 3. Models (7 Files)
Mongoose schemas with validation:

```typescript
// Pattern used across all models
interface IModel extends Document {
  // Fields
  userId: ObjectId;
  // ...timestamps
  createdAt: Date;
  updatedAt: Date;
}

const schema = new Schema<IModel>({
  // Fully typed schema
});

export default mongoose.model<IModel>('CollectionName', schema);
```

**Models:**
- User (Roles, Auth data, Profile)
- MedicineReminder (Schedules, Dosages)
- EmergencyAlert (Location, Severity, Respondents)
- VideoCall (Call metadata, Duration)
- AssistanceRequest (Service type, Status)
- Guide (Content, Category, Links)
- Notification (Type, Status, Data)

### 4. Middleware (1 File)
Authentication & authorization:

```typescript
// JWT verification
export const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.userId = decoded.id;
  req.userRole = decoded.role;
  next();
};

// Role-based access control
export const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.userRole)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};
```

### 5. Routes (7 Files)
RESTful API endpoints:

```
/api/auth          → Authentication endpoints
/api/medicine      → Medicine reminder management
/api/emergency     → Emergency alert management
/api/calls         → Video call management
/api/assistance    → Assistance request management
/api/guides        → Guide retrieval & management
/api/notifications → Notification management
```

### 6. Real-time Communication (Socket.IO)
```typescript
io.on('connection', (socket) => {
  // User room joining
  socket.on('join', (userId) => socket.join(`user_${userId}`));
  
  // Video call signaling (WebRTC)
  socket.on('call-offer', (data) => {
    io.to(`user_${data.recipientId}`).emit('call-offer', data);
  });
  
  // Real-time notifications
  socket.on('send-notification', (data) => {
    io.to(`user_${data.userId}`).emit('notification', data);
  });
});
```

## Frontend Architecture

### 1. App Structure (src/)

**Pages** (6 components):
- `LoginPage.tsx` - Authentication
- `RegisterPage.tsx` - User registration
- `DashboardPage.tsx` - Main dashboard with stats
- `EmergencyPage.tsx` - Emergency alerts
- `AssistancePage.tsx` - Service requests
- `GuidesPage.tsx` - Helpful guides

**Components**:
- `Layout.tsx` - Navigation bar, user menu, layout wrapper

**State Management** (Zustand):
- `authStore.ts` - User authentication state
  - User profile
  - Login/Register methods
  - Token management
  - Auto-logout on expiration

**API Client** (axios):
- `api/index.ts` - Centralized API calls
  - All endpoints grouped by feature
  - Automatic header injection
  - Error handling

### 2. State Management Pattern

```typescript
// Zustand store for auth
export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  
  register: async (data) => {
    const response = await axios.post('/api/auth/register', data);
    localStorage.setItem('token', response.data.token);
    set({ user: response.data.user, token: response.data.token });
  },
  
  login: async (email, password) => {
    // Similar pattern...
  },
  
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
}));
```

### 3. Component Patterns

**Protected Routes**:
```typescript
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;
  return <>{children}</>;
};
```

**Page Components**:
```typescript
export const ComponentPage: React.FC = () => {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    loadData();
  }, []);
  
  const loadData = async () => {
    try {
      const res = await API.getAll();
      setData(res.data);
    } catch (err) {
      handleError(err);
    }
  };
  
  return (
    <Container>
      {/* Material-UI components */}
    </Container>
  );
};
```

### 4. Material-UI Theme

```typescript
const theme = createTheme({
  palette: {
    primary: { main: '#2563eb' },      // Blue
    secondary: { main: '#7c3aed' },    // Purple
    error: { main: '#dc2626' },        // Red
    warning: { main: '#f59e0b' },      // Amber
    success: { main: '#10b981' },      // Green
  },
});
```

## Data Flow

### Authentication Flow
```
1. User enters credentials
   ↓
2. RegisterPage/LoginPage component
   ↓
3. authStore.register/login called
   ↓
4. axios POST to /api/auth/register or /api/auth/login
   ↓
5. AuthController validates & creates user
   ↓
6. JWT token generated
   ↓
7. Token stored in localStorage
   ↓
8. User redirected to dashboard
   ↓
9. Protected routes check for token
```

### Medicine Reminder Flow
```
1. User fills form in DashboardPage
   ↓
2. medicineAPI.create() called
   ↓
3. Request includes: Authorization header (token)
   ↓
4. Express authMiddleware verifies token
   ↓
5. MedicineController.createReminder processes
   ↓
6. Mongoose saves to MongoDB
   ↓
7. Notification created automatically
   ↓
8. Frontend refreshes list via loadData()
```

### Real-time Emergency Alert Flow
```
1. Elderly user creates emergency alert
   ↓
2. Location captured via Geolocation API
   ↓
3. EmergencyController.createAlert processes
   ↓
4. Query nearby volunteers by city
   ↓
5. Create notification for each volunteer
   ↓
6. Socket.IO emits to nearby user rooms
   ↓
7. Volunteer receives notification
   ↓
8. Can acknowledge/resolve immediately
```

## Database Schema Relationships

```
User (1) ─── (M) MedicineReminder
  │
  ├─── (M) EmergencyAlert
  │
  ├─── (M) VideoCall (as initiator/recipient)
  │
  ├─── (M) AssistanceRequest (as elderly/acceptedBy)
  │
  └─── (M) Notification

Guide (shared across users)

Indexes for Performance:
- User: email (unique), role, city
- MedicineReminder: userId, isActive
- EmergencyAlert: userId, status, severity
- VideoCall: initiatorId, recipientId, createdAt
- AssistanceRequest: elderlyId, status, serviceType
- Notification: userId, isRead, createdAt
```

## Security Architecture

### Authentication & Authorization

**JWT Token Structure**:
```json
{
  "id": "user_id",
  "role": "elderly|volunteer|medical|provider",
  "iat": 1234567890,
  "exp": 1234654290
}
```

**Password Security**:
```typescript
// Registration
const hashedPassword = await bcrypt.hash(password, 10);

// Login
const isValid = await bcrypt.compare(password, hashedPassword);
```

**Protected Endpoints**:
```typescript
// All protected routes require valid JWT
router.get('/data', authMiddleware, controller.getData);

// Some routes require specific role
router.post('/guides', authMiddleware, roleMiddleware(['admin']), controller.create);
```

## Error Handling

### Backend Error Handling
```typescript
try {
  // Business logic
  const result = await Model.findById(id);
  if (!result) {
    res.status(404).json({ message: 'Not found' });
    return;
  }
  res.status(200).json(result);
} catch (error: any) {
  res.status(500).json({ message: error.message });
}
```

### Frontend Error Handling
```typescript
try {
  const response = await API.call();
  setData(response.data);
} catch (err: any) {
  const message = err.response?.data?.message || 'Error occurred';
  setError(message);
  // Show alert to user
}
```

## Performance Optimizations

### Backend
1. **Database Indexing**: Indexes on userId, status, createdAt
2. **Query Optimization**: Lean queries for lists
3. **Connection Pooling**: MongoDB default
4. **Caching**: Future implementation with Redis

### Frontend
1. **Code Splitting**: Route-based with React Router
2. **Lazy Loading**: Components loaded on demand
3. **Memoization**: React.memo for expensive components
4. **Virtual Scrolling**: For large lists (future)

## Scalability Considerations

1. **Horizontal Scaling**: Stateless API servers
2. **Load Balancing**: nginx/HAProxy with multiple instances
3. **Database Replication**: MongoDB replica sets
4. **Caching Layer**: Redis for notifications & sessions
5. **Message Queue**: Bull/RabbitMQ for background jobs
6. **CDN**: CloudFront for static assets

## Deployment Architecture

### Development
```
Local Machine:
├── Backend: http://localhost:5000
├── Frontend: http://localhost:3000
└── MongoDB: localhost:27017
```

### Production (Docker)
```
Docker Registry:
├── backend:latest (Node.js image)
├── frontend:latest (Multi-stage build)
└── mongodb:latest (Database image)

Docker Compose:
- Orchestrates containers
- Manages networking
- Volume persistence
```

### Cloud Deployment (e.g., Railway/Heroku)
```
├── Backend Service
│   ├── Env: NODE_ENV=production
│   ├── Port: 5000
│   └── MongoDB Atlas (Cloud DB)
│
└── Frontend Service
    ├── Built files on CDN
    ├── API proxy rules
    └── Auto-scaling enabled
```

## API Response Format

All responses follow consistent format:

```typescript
// Success
{
  "message": "Operation successful",
  "data": { /* response data */ }
}

// Error
{
  "message": "Error description",
  "error": "error_code"
}

// List
{
  "message": "Retrieved successfully",
  "data": [ /* array of items */ ]
}
```

## Future Architecture Enhancements

1. **Microservices**: Separate services for each domain
2. **Event Sourcing**: Event-based architecture
3. **CQRS**: Command Query Responsibility Segregation
4. **GraphQL**: Alternative to REST API
5. **API Versioning**: /api/v1/, /api/v2/, etc.
6. **Admin Dashboard**: Analytics and management
7. **Mobile App**: React Native sharing business logic
8. **Service Workers**: Offline functionality
9. **Progressive Web App**: PWA capabilities

---

**Architecture Summary:**
- Type: N-tier (Client → API → Business Logic → Data)
- Pattern: MVC (Model-View-Controller)
- Real-time: WebSocket (Socket.IO)
- Scalability: Stateless backend, horizontal scaling ready
- Security: JWT + RBAC + Password hashing
- Performance: Optimized queries, caching ready, CDN prepared
