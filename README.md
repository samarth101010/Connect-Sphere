# ConnectSphere 🌐

A modern, feature-rich video conferencing platform built with React and Node.js. ConnectSphere provides professional-grade video calling with an intuitive, beautiful interface.

![ConnectSphere](https://img.shields.io/badge/ConnectSphere-Video%20Conferencing-blueviolet)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Socket.io](https://img.shields.io/badge/Socket.io-4.7.3-green)
![WebRTC](https://img.shields.io/badge/WebRTC-Enabled-orange)

## ✨ Features

### Core Video Conferencing
- **HD Video & Audio**: Crystal clear video and audio quality
- **Screen Sharing**: Share your screen with participants
- **Real-time Chat**: In-meeting text chat with message history
- **Multiple Participants**: Support for group video calls

### Enhanced UI/UX
- **Modern Glassmorphism Design**: Beautiful, contemporary interface
- **Grid & Spotlight Views**: Switch between layout modes
- **Picture-in-Picture**: Floating local video preview
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Interactive Features
- **Reactions**: Send emoji reactions (👍 ❤️ 😂 👏 🎉)
- **Raise Hand**: Get attention without interrupting
- **Participant List**: View all meeting participants
- **Meeting Timer**: Track meeting duration

### Professional Tools
- **Waiting Room/Lobby**: Preview and test devices before joining
- **Device Controls**: Toggle camera and microphone before/during calls
- **Meeting History**: Track your past meetings
- **User Authentication**: Secure login and registration

### Technical Features
- **WebRTC**: Peer-to-peer video streaming
- **Socket.io**: Real-time bidirectional communication
- **Noise Suppression Ready**: Infrastructure for audio enhancement
- **Virtual Background Ready**: Prepared for background effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB database

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd connectsphere
```

2. **Install Backend Dependencies**
```bash
cd BACKEND
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../FRONTEND
npm install
```

4. **Configure Environment**

Update `BACKEND/src/app.js` with your MongoDB connection string:
```javascript
const connectionDb = await mongoose.connect("your-mongodb-connection-string")
```

Update `FRONTEND/src/environment.js` with your backend URL:
```javascript
const server = "http://localhost:8000"
export default server;
```

### Running the Application

1. **Start Backend Server**
```bash
cd BACKEND
npm run dev
```
The backend will run on `http://localhost:8000`

2. **Start Frontend Development Server**
```bash
cd FRONTEND
npm start
```
The frontend will run on `http://localhost:3000`

3. **Access the Application**
Open your browser and navigate to `http://localhost:3000`

## 📱 Usage

### Joining a Meeting

1. **Landing Page**: Click "Get Started" or "Login"
2. **Authentication**: Register or login with your credentials
3. **Home Dashboard**: Enter a meeting code or create a new meeting
4. **Lobby**: 
   - Enter your name
   - Test your camera and microphone
   - Click "Join Now"

### During a Meeting

#### Control Bar (Bottom)
- 🎥 **Camera**: Toggle video on/off
- 🎤 **Microphone**: Mute/unmute audio
- 🖥️ **Screen Share**: Share your screen
- ✋ **Raise Hand**: Signal you want to speak
- 😊 **Reactions**: Send emoji reactions
- 👥 **Participants**: View participant list
- 💬 **Chat**: Open chat panel
- 🔄 **View Mode**: Switch between grid and spotlight
- ❌ **Leave**: End the call

#### Top Bar
- ⏱️ **Timer**: Meeting duration
- 👥 **Count**: Number of participants

### Keyboard Shortcuts (Future Enhancement)
- `Ctrl/Cmd + D`: Toggle microphone
- `Ctrl/Cmd + E`: Toggle camera
- `Ctrl/Cmd + Shift + C`: Open/close chat

## 🏗️ Architecture

### Frontend Structure
```
FRONTEND/
├── src/
│   ├── pages/
│   │   ├── landing.jsx          # Landing page
│   │   ├── authentication.jsx   # Login/Register
│   │   ├── home.jsx            # Dashboard
│   │   ├── VideoMeet.jsx       # Main video call interface
│   │   └── history.jsx         # Meeting history
│   ├── contexts/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── styles/
│   │   └── videoComponent.module.css  # Video UI styles
│   ├── utils/
│   │   └── withAuth.jsx        # Auth HOC
│   └── App.js                  # Main app component
```

### Backend Structure
```
BACKEND/
├── src/
│   ├── controllers/
│   │   ├── socketManager.js    # WebSocket logic
│   │   └── user.controller.js  # User management
│   ├── models/
│   │   ├── user.model.js       # User schema
│   │   └── meeting.model.js    # Meeting schema
│   ├── routes/
│   │   └── users.routes.js     # API routes
│   └── app.js                  # Server entry point
```

## 🎨 Design System

### Color Palette
- **Primary Gradient**: `#667eea` → `#764ba2`
- **Secondary Gradient**: `#ff6b6b` → `#ee5a6f`
- **Background**: `#0f0c29` → `#302b63` → `#24243e`
- **Glass Effect**: `rgba(255, 255, 255, 0.1)` with backdrop blur

### Typography
- **Font Family**: Inter, -apple-system, BlinkMacSystemFont
- **Headings**: 700-800 weight
- **Body**: 400-500 weight

## 🔧 Technology Stack

### Frontend
- **React** 18.2.0 - UI framework
- **Material-UI** 5.15.4 - Component library
- **Socket.io Client** 4.7.3 - Real-time communication
- **React Router** 6.21.1 - Navigation
- **WebRTC** - Video/audio streaming

### Backend
- **Node.js** - Runtime environment
- **Express** 5.1.0 - Web framework
- **Socket.io** 4.8.1 - WebSocket server
- **MongoDB** - Database
- **Mongoose** 8.15.1 - ODM
- **bcrypt** 6.0.0 - Password hashing

## 🚧 Future Enhancements

### Planned Features
- [ ] Virtual backgrounds and blur effects
- [ ] Recording functionality
- [ ] Breakout rooms
- [ ] Polls and Q&A
- [ ] Whiteboard collaboration
- [ ] File sharing
- [ ] Calendar integration
- [ ] Meeting scheduling
- [ ] Waiting room with host approval
- [ ] Co-host capabilities
- [ ] Advanced noise suppression
- [ ] Beauty filters
- [ ] Live transcription/captions
- [ ] Meeting analytics
- [ ] Custom branding

### Technical Improvements
- [ ] End-to-end encryption
- [ ] SFU (Selective Forwarding Unit) for better scalability
- [ ] TURN server configuration
- [ ] Progressive Web App (PWA)
- [ ] Mobile native apps
- [ ] Performance optimizations
- [ ] Automated testing
- [ ] CI/CD pipeline

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- **Sam** - Initial work

## 🙏 Acknowledgments

- WebRTC for peer-to-peer communication
- Socket.io for real-time features
- Material-UI for beautiful components
- The open-source community

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

**ConnectSphere** - Connect Seamlessly, Collaborate Effortlessly 🌐✨
