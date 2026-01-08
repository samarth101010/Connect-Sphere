# 🌐 ConnectSphere - Website Links

## 📍 Main Links

### 🏠 Landing Page (Start Here!)
```
http://localhost:3000
```
**What you'll see:**
- Beautiful welcome page
- "Get Started" button
- "Login" and "Register" options
- ConnectSphere branding

---

### 🔐 Authentication (Login/Register)
```
http://localhost:3000/auth
```
**What you'll see:**
- Modern login/signup page
- Toggle between Sign In and Sign Up
- Beautiful animated background
- Glassmorphism design

---

### 🏡 Home Dashboard (After Login)
```
http://localhost:3000/home
```
**What you'll see:**
- Meeting code input
- "Join" button to enter meetings
- History button
- Logout option

**Note:** You must be logged in to access this page

---

### 🎥 Join a Meeting
```
http://localhost:3000/YOUR_MEETING_CODE
```

**Examples:**
- `http://localhost:3000/test123`
- `http://localhost:3000/mymeeting`
- `http://localhost:3000/team-call`

**What you'll see:**
- Lobby/waiting room
- Camera and microphone preview
- Name input
- "Join Now" button

---

### 📜 Meeting History
```
http://localhost:3000/history
```
**What you'll see:**
- List of your past meetings
- Meeting codes you've joined
- Timestamps

**Note:** You must be logged in to access this page

---

## 🎯 Quick Navigation Flow

### For New Users:

```
1. Landing Page
   http://localhost:3000
   ↓ Click "Get Started"

2. Authentication
   http://localhost:3000/auth
   ↓ Sign Up → Sign In

3. Home Dashboard
   http://localhost:3000/home
   ↓ Enter meeting code

4. Meeting Lobby
   http://localhost:3000/YOUR_CODE
   ↓ Setup camera/mic

5. In Meeting!
   ↓ Video call active
```

### For Existing Users:

```
1. Landing Page
   http://localhost:3000
   ↓ Click "Login"

2. Authentication
   http://localhost:3000/auth
   ↓ Sign In

3. Home Dashboard
   http://localhost:3000/home
   ↓ Enter meeting code

4. Join Meeting
   http://localhost:3000/YOUR_CODE
```

---

## 🚀 Quick Start Guide

### Step 1: Open Landing Page
```
http://localhost:3000
```

### Step 2: Create Account
1. Click **"Get Started"** or **"Register"**
2. Fill in your details
3. Click **"Create Account"**

### Step 3: Login
1. Enter your username
2. Enter your password
3. Click **"Sign In"**

### Step 4: Join Meeting
1. Enter meeting code (e.g., "test123")
2. Click **"Join"**
3. Setup camera/mic in lobby
4. Click **"Join Now"**

### Step 5: Start Meeting! 🎉

---

## 📱 Direct Access Links

### Test Meeting (Quick Test)
```
http://localhost:3000/test123
```
Use this to quickly test your camera and audio!

### Create Your Own Meeting
```
http://localhost:3000/YOUR_CUSTOM_CODE
```
Replace `YOUR_CUSTOM_CODE` with any name:
- `mymeeting`
- `team-standup`
- `project-review`
- `family-call`

---

## 🔗 Share Meeting Links

### To Invite Others:

**Option 1: Share Meeting Code**
```
Meeting Code: test123
```
They enter this code on the home page

**Option 2: Share Direct Link**
```
http://localhost:3000/test123
```
They click and join directly

**Option 3: For Production (After Deployment)**
```
https://your-domain.com/test123
```

---

## 🎨 Page Descriptions

### Landing Page Features:
- ✨ Beautiful gradient background
- 🎯 Clear call-to-action buttons
- 📱 Fully responsive design
- 🌟 Professional branding

### Authentication Page Features:
- 🎨 Modern glassmorphism design
- 🔄 Smooth toggle between login/signup
- 🔒 Secure password handling
- ✅ Real-time validation
- 📱 Mobile-friendly

### Home Dashboard Features:
- 🎯 Simple meeting code input
- 📜 Access to meeting history
- 🚪 Easy logout
- 🎨 Clean, professional design

### Meeting Page Features:
- 🎥 HD video and audio
- 💬 Real-time chat
- 🖥️ Screen sharing
- 😊 Reactions and hand raise
- 👥 Participant list
- 🎛️ Full control bar

---

## 🔧 Troubleshooting Links

### If Page Won't Load:

1. **Check servers are running:**
   - Backend: Should be running on port 8000
   - Frontend: Should be running on port 3000

2. **Try these links in order:**
   ```
   http://localhost:3000
   http://127.0.0.1:3000
   http://localhost:3000/auth
   ```

3. **Check browser console:**
   - Press F12
   - Look for errors
   - Refresh page (F5)

### If Redirected to Login:

Some pages require authentication:
- `/home` - Must be logged in
- `/history` - Must be logged in
- Meeting pages - Must be logged in

**Solution:** Login first at:
```
http://localhost:3000/auth
```

---

## 📋 Bookmark These Links

### Essential Bookmarks:

1. **Landing Page**
   ```
   http://localhost:3000
   ```

2. **Login**
   ```
   http://localhost:3000/auth
   ```

3. **Home**
   ```
   http://localhost:3000/home
   ```

4. **Test Meeting**
   ```
   http://localhost:3000/test123
   ```

---

## 🌐 For Production Deployment

### After deploying, your links will be:

**Landing Page:**
```
https://your-domain.com
```

**Authentication:**
```
https://your-domain.com/auth
```

**Home Dashboard:**
```
https://your-domain.com/home
```

**Meeting:**
```
https://your-domain.com/meeting-code
```

---

## 💡 Pro Tips

### Creating Meeting Codes:

**Good Codes:**
- ✅ `team-meeting`
- ✅ `project-review`
- ✅ `standup-jan8`
- ✅ `family-call`

**Avoid:**
- ❌ Very long codes
- ❌ Special characters
- ❌ Spaces (use hyphens instead)

### Sharing Meetings:

**For Quick Meetings:**
```
"Join me at: http://localhost:3000/quickchat"
```

**For Scheduled Meetings:**
```
"Team Meeting Tomorrow
Time: 10:00 AM
Link: http://localhost:3000/team-jan9"
```

---

## 🎯 Quick Reference

| Page | URL | Requires Login? |
|------|-----|-----------------|
| Landing | `http://localhost:3000` | No |
| Auth | `http://localhost:3000/auth` | No |
| Home | `http://localhost:3000/home` | Yes |
| History | `http://localhost:3000/history` | Yes |
| Meeting | `http://localhost:3000/CODE` | Yes |

---

## 🆘 Need Help?

### Can't Access Website?

1. **Check servers are running:**
   ```
   Backend: http://localhost:8000
   Frontend: http://localhost:3000
   ```

2. **Restart servers if needed:**
   ```
   cd BACKEND
   npm run dev
   
   cd FRONTEND
   npm start
   ```

3. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear cached files
   - Refresh page

### Still Having Issues?

Read these guides:
- **USER_GUIDE.md** - Complete user manual
- **QUICK_TROUBLESHOOTING.md** - Fast solutions
- **CAMERA_AUDIO_FIX.md** - Camera/audio help

---

## 🎉 You're All Set!

**Your ConnectSphere website is now open at:**
```
http://localhost:3000
```

**Enjoy your video conferencing platform!** 🌐✨

---

**ConnectSphere** - Connect Seamlessly, Collaborate Effortlessly
