# ConnectSphere - Quick Start Guide 🚀

Get ConnectSphere up and running in 5 minutes!

## Prerequisites ✅

- Node.js (v14+) - [Download](https://nodejs.org/)
- MongoDB - [Local](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- Git

## Installation Steps

### 1️⃣ Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd connectsphere

# Install backend dependencies
cd BACKEND
npm install

# Install frontend dependencies
cd ../FRONTEND
npm install
```

### 2️⃣ Configure Database

**Option A: Local MongoDB**
```javascript
// BACKEND/src/app.js (line 18)
const connectionDb = await mongoose.connect("mongodb://localhost:27017/connectsphere")
```

**Option B: MongoDB Atlas (Recommended)**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `BACKEND/src/app.js`:
```javascript
const connectionDb = await mongoose.connect("mongodb+srv://username:password@cluster.mongodb.net/connectsphere")
```

### 3️⃣ Start the Application

**Terminal 1 - Backend:**
```bash
cd BACKEND
npm run dev
```
✅ Backend running on `http://localhost:8000`

**Terminal 2 - Frontend:**
```bash
cd FRONTEND
npm start
```
✅ Frontend running on `http://localhost:3000`

### 4️⃣ Test the Application

1. Open browser: `http://localhost:3000`
2. Click "Get Started"
3. Register a new account
4. Enter a meeting code (e.g., "test123")
5. Click "Join"
6. Enter your name and click "Join Now"

🎉 **You're in a meeting!**

## Testing with Multiple Participants

### Method 1: Multiple Browser Windows
1. Open the meeting in one browser window
2. Copy the URL (e.g., `http://localhost:3000/test123`)
3. Open in another browser window (or incognito)
4. Join with a different name

### Method 2: Different Browsers
1. Join in Chrome
2. Join in Firefox/Edge with same meeting code

### Method 3: Different Devices
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Join from mobile: `http://YOUR_IP:3000/test123`

## Quick Feature Tour

### In the Lobby
- ✅ Preview your camera
- ✅ Test microphone
- ✅ Enter your name

### During Meeting
- 🎥 **Camera button**: Toggle video
- 🎤 **Mic button**: Mute/unmute
- 🖥️ **Screen share**: Share your screen
- ✋ **Raise hand**: Get attention
- 😊 **Reactions**: Send emojis
- 👥 **Participants**: View attendees
- 💬 **Chat**: Send messages
- 🔄 **View mode**: Grid/Spotlight
- ❌ **Leave**: End call

## Troubleshooting

### Backend won't start
```bash
# Check if port 8000 is in use
# Windows:
netstat -ano | findstr :8000

# Mac/Linux:
lsof -i :8000

# Kill the process or change port in BACKEND/src/app.js
```

### Frontend won't start
```bash
# Check if port 3000 is in use
# Change port: set PORT=3001 (Windows) or export PORT=3001 (Mac/Linux)
npm start
```

### Camera/Mic not working
- Allow browser permissions
- Check if another app is using camera/mic
- Try different browser
- Use HTTPS in production (required for getUserMedia)

### Can't connect to MongoDB
- Check MongoDB is running: `mongod --version`
- Verify connection string
- Check network/firewall settings
- For Atlas: Whitelist your IP

### Participants can't see each other
- Check both are in same meeting code
- Verify backend is running
- Check browser console for errors
- Try refreshing both browsers

## Next Steps

### Customize Your Instance
1. **Change branding**: Update logos in `FRONTEND/public/`
2. **Modify colors**: Edit `FRONTEND/src/App.css` and `videoComponent.module.css`
3. **Add features**: Check `CONFIGURATION.md` for advanced setup

### Deploy to Production
1. **Backend**: Deploy to Render, Heroku, or Railway
2. **Frontend**: Deploy to Vercel, Netlify, or Cloudflare Pages
3. **Database**: Use MongoDB Atlas
4. See `CONFIGURATION.md` for deployment guide

### Enhance Security
- Add JWT authentication
- Implement room passwords
- Add waiting room approval
- Enable HTTPS

## Common Commands

```bash
# Backend
npm run dev          # Development with nodemon
npm start           # Production
npm run prod        # PM2 production

# Frontend
npm start           # Development server
npm run build       # Production build
npm test            # Run tests
```

## Project Structure

```
connectsphere/
├── BACKEND/
│   ├── src/
│   │   ├── app.js              # Server entry
│   │   ├── controllers/        # Business logic
│   │   ├── models/            # Database schemas
│   │   └── routes/            # API endpoints
│   └── package.json
├── FRONTEND/
│   ├── src/
│   │   ├── pages/             # React pages
│   │   ├── contexts/          # React contexts
│   │   ├── styles/            # CSS modules
│   │   └── App.js             # Main component
│   └── package.json
└── README.md
```

## Resources

- 📖 [Full Documentation](README.md)
- ⚙️ [Configuration Guide](CONFIGURATION.md)
- 🐛 [Report Issues](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)

## Getting Help

1. Check this guide
2. Read `README.md` and `CONFIGURATION.md`
3. Search existing issues
4. Open a new issue with:
   - What you tried
   - Error messages
   - Browser/OS info
   - Screenshots

## Success Checklist ✅

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] MongoDB connected
- [ ] Can register/login
- [ ] Can create/join meeting
- [ ] Camera and mic working
- [ ] Can see other participants
- [ ] Chat working
- [ ] Screen share working

---

**Need help?** Open an issue or contact: your-email@example.com

**ConnectSphere** - Connect Seamlessly, Collaborate Effortlessly 🌐✨
