# 🚀 Start Here - ConnectSphere Setup

## ⚠️ MongoDB Connection Error?

If you're seeing this error:
```
Error: querySrv ENOTFOUND _mongodb._tcp.cluster0...
```

**Don't worry!** This just means MongoDB isn't set up yet. Here's the quickest fix:

---

## 🎯 Quick Fix (5 minutes)

### Step 1: Install MongoDB Locally

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Run installer (click Next, Next, Next...)
3. MongoDB starts automatically!

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Restart Backend
```bash
cd BACKEND
npm run dev
```

✅ **Done!** You should see:
```
✅ MongoDB Connected! Host: localhost
🚀 ConnectSphere Backend running on port 8000
```

---

## 🌐 Alternative: Use Cloud MongoDB (No Installation)

Don't want to install MongoDB? Use the free cloud version:

1. **Sign up:** https://www.mongodb.com/cloud/atlas (Free!)
2. **Create cluster** (choose FREE tier)
3. **Get connection string**
4. **Update** `BACKEND/src/app.js` line 25 with your connection string

📖 **Detailed guide:** See `BACKEND/MONGODB_SETUP.md`

---

## 📋 Complete Setup Checklist

### Backend Setup
- [ ] Install Node.js (v14+)
- [ ] Install MongoDB (local or Atlas)
- [ ] `cd BACKEND && npm install`
- [ ] `npm run dev`
- [ ] See "✅ MongoDB Connected!"

### Frontend Setup
- [ ] `cd FRONTEND && npm install`
- [ ] `npm start`
- [ ] Browser opens to http://localhost:3000

### Test It
- [ ] Click "Get Started"
- [ ] Register an account
- [ ] Join a meeting
- [ ] Test camera/mic
- [ ] 🎉 Success!

---

## 📚 Documentation

- **Quick Start:** `QUICKSTART.md` - 5-minute setup guide
- **MongoDB Setup:** `BACKEND/MONGODB_SETUP.md` - Database setup
- **Configuration:** `CONFIGURATION.md` - Advanced config
- **Features:** `FEATURES.md` - What ConnectSphere can do
- **Full Docs:** `README.md` - Complete documentation

---

## 🆘 Still Having Issues?

### Common Problems & Solutions

**Problem:** Backend won't start
```bash
# Check if port 8000 is in use
netstat -ano | findstr :8000  # Windows
lsof -i :8000                 # Mac/Linux

# Change port in BACKEND/src/app.js if needed
```

**Problem:** Frontend won't start
```bash
# Port 3000 in use? Change it:
set PORT=3001 && npm start    # Windows
PORT=3001 npm start           # Mac/Linux
```

**Problem:** Can't connect to MongoDB
- ✅ Is MongoDB running? Check `BACKEND/MONGODB_SETUP.md`
- ✅ Using Atlas? Check connection string
- ✅ Firewall blocking? Check network settings

**Problem:** Camera/Mic not working
- ✅ Allow browser permissions
- ✅ Close other apps using camera/mic
- ✅ Try different browser
- ✅ Use HTTPS in production

---

## 🎯 What You Get

ConnectSphere is a **professional video conferencing platform** with:

✨ **Core Features:**
- HD video & audio calls
- Screen sharing
- Real-time chat
- Multiple participants

🎨 **Modern UI:**
- Beautiful glassmorphism design
- Smooth animations
- Fully responsive
- Professional look

🚀 **Interactive:**
- Emoji reactions (👍 ❤️ 😂 👏 🎉)
- Raise hand
- Participant list
- Meeting timer
- Grid & spotlight views

---

## 🎓 Learning Path

1. **Get it running** (this guide)
2. **Explore features** (`FEATURES.md`)
3. **Customize it** (`CONFIGURATION.md`)
4. **Deploy it** (`README.md` deployment section)
5. **Extend it** (add your own features!)

---

## 💡 Pro Tips

- **Development:** Use local MongoDB (faster, works offline)
- **Production:** Use MongoDB Atlas (managed, scalable)
- **Testing:** Open multiple browser windows to test
- **Mobile:** Access from phone using your computer's IP
- **Customization:** All colors/styles in CSS files

---

## 🤝 Need Help?

1. Check the documentation files
2. Read `BACKEND/MONGODB_SETUP.md` for database issues
3. Search existing GitHub issues
4. Open a new issue with details

---

## ✅ Success Indicators

You'll know it's working when you see:

**Backend Terminal:**
```
✅ MongoDB Connected! Host: localhost
🚀 ConnectSphere Backend running on port 8000
```

**Frontend Terminal:**
```
Compiled successfully!
webpack compiled with 0 warnings
```

**Browser:**
- Beautiful landing page loads
- Can register/login
- Can join meetings
- Camera/mic work

---

## 🎉 Ready to Go?

```bash
# Terminal 1 - Backend
cd BACKEND
npm install
npm run dev

# Terminal 2 - Frontend  
cd FRONTEND
npm install
npm start

# Browser opens automatically to http://localhost:3000
```

**Welcome to ConnectSphere!** 🌐✨

---

**Questions?** Check the docs or open an issue!
