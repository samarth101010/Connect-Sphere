# ConnectSphere Configuration Guide

This guide will help you configure ConnectSphere for your environment.

## Environment Configuration

### Backend Configuration

#### 1. Database Setup

Edit `BACKEND/src/app.js` and update the MongoDB connection string:

```javascript
const connectionDb = await mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
```

**Options:**
- **Local MongoDB**: `mongodb://localhost:27017/connectsphere`
- **MongoDB Atlas**: Get your connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
  - Format: `mongodb+srv://username:password@cluster.mongodb.net/connectsphere`

#### 2. Server Port

Default port is `8000`. To change it, modify `BACKEND/src/app.js`:

```javascript
app.set("port", (process.env.PORT || YOUR_PORT))
```

#### 3. CORS Configuration

The backend allows all origins by default. For production, update `BACKEND/src/controllers/socketManager.js`:

```javascript
const io = new Server(server, {
    cors: {
        origin: "https://your-frontend-domain.com", // Your frontend URL
        methods: ["GET", "POST"],
        credentials: true
    }
});
```

### Frontend Configuration

#### 1. Backend URL

Edit `FRONTEND/src/environment.js`:

```javascript
let IS_PROD = false; // Set to true for production

const server = IS_PROD ?
    "https://your-backend-domain.com" :  // Production backend URL
    "http://localhost:8000"              // Development backend URL

export default server;
```

#### 2. WebRTC Configuration

For production, you may need to add TURN servers for better connectivity. Edit `FRONTEND/src/pages/VideoMeet.jsx`:

```javascript
const peerConfigConnections = {
    "iceServers": [
        { "urls": "stun:stun.l.google.com:19302" },
        // Add TURN servers for production
        {
            "urls": "turn:your-turn-server.com:3478",
            "username": "your-username",
            "credential": "your-password"
        }
    ]
}
```

**Free TURN Server Options:**
- [Twilio STUN/TURN](https://www.twilio.com/stun-turn)
- [Xirsys](https://xirsys.com/)
- Self-hosted with [coturn](https://github.com/coturn/coturn)

## Deployment

### Backend Deployment (Render, Heroku, etc.)

1. **Environment Variables**
   Create a `.env` file or set environment variables:
   ```
   PORT=8000
   MONGODB_URI=your_mongodb_connection_string
   NODE_ENV=production
   ```

2. **Update app.js to use environment variables**
   ```javascript
   import dotenv from 'dotenv';
   dotenv.config();

   const connectionDb = await mongoose.connect(process.env.MONGODB_URI)
   ```

3. **Install dotenv**
   ```bash
   cd BACKEND
   npm install dotenv
   ```

### Frontend Deployment (Vercel, Netlify, etc.)

1. **Build the application**
   ```bash
   cd FRONTEND
   npm run build
   ```

2. **Set environment variables** in your hosting platform:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-domain.com
   ```

3. **Update environment.js** to use environment variable:
   ```javascript
   const server = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000"
   export default server;
   ```

## Security Best Practices

### 1. Authentication
- Implement JWT tokens for secure authentication
- Use HTTPS in production
- Add rate limiting to prevent abuse

### 2. Database Security
- Never commit credentials to version control
- Use environment variables for sensitive data
- Enable MongoDB authentication
- Use IP whitelisting in MongoDB Atlas

### 3. WebRTC Security
- Implement room passwords/PINs
- Add waiting room with host approval
- Limit meeting duration for free tier
- Monitor and limit concurrent connections

### 4. CORS Configuration
- Restrict CORS to your frontend domain only
- Don't use wildcard (*) in production

## Performance Optimization

### 1. Video Quality Settings

Adjust video constraints in `VideoMeet.jsx`:

```javascript
const constraints = {
    video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        frameRate: { ideal: 30 }
    },
    audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true
    }
};
```

### 2. Connection Limits

For better performance, limit participants per room in `socketManager.js`:

```javascript
const MAX_PARTICIPANTS = 10;

socket.on("join-call", (path) => {
    if (connections[path] && connections[path].length >= MAX_PARTICIPANTS) {
        socket.emit("room-full");
        return;
    }
    // ... rest of the code
});
```

### 3. Media Server (SFU)

For large meetings (>10 participants), consider using an SFU like:
- [Jitsi Videobridge](https://jitsi.org/jitsi-videobridge/)
- [Mediasoup](https://mediasoup.org/)
- [Janus Gateway](https://janus.conf.meetecho.com/)

## Monitoring and Analytics

### 1. Error Tracking
Integrate error tracking services:
- [Sentry](https://sentry.io/)
- [LogRocket](https://logrocket.com/)

### 2. Analytics
Track usage with:
- Google Analytics
- Mixpanel
- Custom analytics dashboard

### 3. Performance Monitoring
- Monitor WebRTC stats
- Track connection quality
- Log meeting durations and participant counts

## Troubleshooting

### Common Issues

#### 1. Camera/Microphone Not Working
- Check browser permissions
- Ensure HTTPS in production (required for getUserMedia)
- Test with different browsers

#### 2. Connection Issues
- Verify STUN/TURN server configuration
- Check firewall settings
- Test network connectivity

#### 3. Audio Echo
- Enable echo cancellation in audio constraints
- Ensure participants use headphones

#### 4. Video Quality Issues
- Adjust video constraints
- Check network bandwidth
- Implement adaptive bitrate

## Advanced Features Setup

### 1. Recording
Integrate with:
- [RecordRTC](https://recordrtc.org/)
- Server-side recording with FFmpeg
- Cloud recording services

### 2. Virtual Backgrounds
Use libraries like:
- [BodyPix](https://github.com/tensorflow/tfjs-models/tree/master/body-pix)
- [MediaPipe](https://google.github.io/mediapipe/)

### 3. Transcription
Integrate:
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Google Cloud Speech-to-Text](https://cloud.google.com/speech-to-text)
- [AWS Transcribe](https://aws.amazon.com/transcribe/)

## Support

For issues or questions:
- Check the [README.md](README.md)
- Open an issue on GitHub
- Contact: your-email@example.com

---

**ConnectSphere** - Professional Video Conferencing Platform
