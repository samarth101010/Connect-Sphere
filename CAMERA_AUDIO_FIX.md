# 🎥 Camera & Audio Fix Guide

## ⚡ QUICK FIX - Do This First!

### Step 1: Grant Browser Permissions

**Look at your browser's address bar** (where the URL is):

```
🔒 localhost:3000/test123  [🎥] [🔊]
     ↑                      ↑    ↑
   Lock icon          Camera  Microphone
```

**Click the camera icon** and select **"Allow"**

Then **refresh the page** (press F5)

---

## 🎯 Step-by-Step: Enable Camera & Audio

### For Chrome/Edge:

1. **Look at address bar** (top of browser)
2. **See a camera icon** with an X? Click it!
3. **Select "Always allow"** for:
   - Camera
   - Microphone
4. **Click "Done"**
5. **Refresh page** (F5 or reload button)

### For Firefox:

1. **Look at address bar**
2. **Click the camera icon**
3. **Click "Clear permissions"**
4. **Refresh page**
5. **Click "Allow"** when prompted

### For Safari:

1. **Safari menu** > **Settings**
2. **Websites tab**
3. **Camera** - set to "Allow"
4. **Microphone** - set to "Allow"
5. **Refresh page**

---

## 🔍 Visual Guide: What You Should See

### ✅ CORRECT - Camera Working:

```
┌─────────────────────────────┐
│  Lobby - Join Meeting       │
├─────────────────────────────┤
│                             │
│   ┌───────────────────┐     │
│   │                   │     │
│   │   YOUR FACE       │     │  ← You should see yourself!
│   │   HERE            │     │
│   │                   │     │
│   └───────────────────┘     │
│                             │
│   Name: [John Doe____]      │
│                             │
│   [🎥] [🎤]                 │  ← Icons should be BLUE
│                             │
│   [Join Now]                │
└─────────────────────────────┘
```

### ❌ WRONG - Camera Not Working:

```
┌─────────────────────────────┐
│  Lobby - Join Meeting       │
├─────────────────────────────┤
│                             │
│   ┌───────────────────┐     │
│   │                   │     │
│   │   BLACK           │     │  ← Black screen = problem!
│   │   SCREEN          │     │
│   │                   │     │
│   └───────────────────┘     │
│                             │
│   Name: [John Doe____]      │
│                             │
│   [🎥] [🎤]                 │  ← Icons might be RED
│                             │
│   [Join Now]                │
└─────────────────────────────┘
```

---

## 🚨 Common Problems & Instant Solutions

### Problem 1: Black Screen in Lobby

**Cause:** Browser doesn't have camera permission

**Fix:**
```
1. Click camera icon in address bar
2. Select "Allow"
3. Press F5 to refresh
```

### Problem 2: Red Camera Icon

**Cause:** Camera is turned off

**Fix:**
```
1. Click the camera icon (it will turn blue)
2. You should now see yourself
```

### Problem 3: "Permission Denied" Message

**Cause:** You clicked "Block" when browser asked for permission

**Fix:**
```
1. Click lock icon (🔒) in address bar
2. Find Camera and Microphone
3. Change both to "Allow"
4. Refresh page (F5)
```

### Problem 4: Camera Works in Other Apps But Not Here

**Cause:** Another app is using your camera

**Fix:**
```
1. Close these apps:
   - Zoom
   - Skype
   - Microsoft Teams
   - Discord
   - Other browser tabs with video
2. Restart browser
3. Try again
```

### Problem 5: Can't Hear Anything

**Cause:** Microphone muted or volume too low

**Fix:**
```
1. Check microphone icon is BLUE (not red)
2. Check system volume is up
3. Check speakers/headphones connected
4. Try headphones
```

---

## 🎬 Complete Walkthrough

### First Time Using ConnectSphere:

**1. Open the Website**
```
http://localhost:3000
```

**2. Login**
```
- Enter username
- Enter password
- Click "Sign In"
```

**3. Join a Meeting**
```
- Enter meeting code: "test123"
- Click "Join"
```

**4. Browser Will Ask for Permissions**
```
┌────────────────────────────────────┐
│ localhost:3000 wants to:           │
│                                    │
│ • Use your camera                  │
│ • Use your microphone              │
│                                    │
│  [Block]  [Allow]  ← Click Allow! │
└────────────────────────────────────┘
```

**5. You're in the Lobby**
```
- You should see yourself
- Camera icon should be blue
- Microphone icon should be blue
```

**6. Enter Your Name**
```
- Type your name: "John"
```

**7. Click "Join Now"**
```
- You're in the meeting!
```

**8. You Should See:**
```
- Your video in bottom-right corner
- Control bar at bottom
- Timer at top
```

---

## 🔧 System Settings Check

### Windows Users:

**Check Camera Permission:**
```
1. Press Windows + I (Settings)
2. Privacy & Security
3. Camera
4. Turn ON "Camera access"
5. Turn ON "Let apps access your camera"
6. Scroll down, enable for your browser
```

**Check Microphone Permission:**
```
1. Press Windows + I (Settings)
2. Privacy & Security
3. Microphone
4. Turn ON "Microphone access"
5. Turn ON "Let apps access your microphone"
6. Scroll down, enable for your browser
```

### Mac Users:

**Check Camera Permission:**
```
1. System Preferences
2. Security & Privacy
3. Camera tab
4. Check box next to your browser
5. Restart browser
```

**Check Microphone Permission:**
```
1. System Preferences
2. Security & Privacy
3. Microphone tab
4. Check box next to your browser
5. Restart browser
```

---

## 📱 Testing Your Setup

### Before Joining Important Meeting:

**1. Test Camera:**
```
- Open lobby
- Do you see yourself? ✅
- Is image clear? ✅
- Is lighting good? ✅
```

**2. Test Microphone:**
```
- Speak normally
- Can you hear yourself? ✅
- Is volume good? ✅
- Any echo? Use headphones! ✅
```

**3. Test Internet:**
```
- Video smooth? ✅
- Audio clear? ✅
- No lag? ✅
```

---

## 💡 Pro Tips for Perfect Video/Audio

### Camera Tips:

1. **Face the light** (window or lamp in front of you)
2. **Clean camera lens** (if blurry)
3. **Position camera at eye level**
4. **Check background** (what's behind you)
5. **Sit 2-3 feet from camera**

### Audio Tips:

1. **Use headphones** (prevents echo)
2. **Quiet environment** (close windows, doors)
3. **Microphone close to mouth** (6-12 inches)
4. **Mute when not speaking** (reduces noise)
5. **Test before important meetings**

### Internet Tips:

1. **Use wired connection** (more stable)
2. **Close other apps** (saves bandwidth)
3. **Close other browser tabs**
4. **Don't download while in meeting**
5. **Sit close to WiFi router**

---

## 🆘 Still Not Working?

### Try This Checklist:

- [ ] Browser permissions granted?
- [ ] Camera icon in address bar clicked?
- [ ] Page refreshed (F5)?
- [ ] Other apps closed (Zoom, Skype, etc.)?
- [ ] Browser restarted?
- [ ] Computer restarted?
- [ ] Using Chrome browser?
- [ ] Camera works in other apps?
- [ ] System settings allow camera?
- [ ] Antivirus not blocking?

### If All Else Fails:

1. **Try different browser:**
   - Download Chrome if you don't have it
   - Chrome has best WebRTC support

2. **Try different device:**
   - Another computer
   - Tablet
   - Different phone

3. **Check hardware:**
   - Camera physically working?
   - Microphone physically working?
   - Cables connected?

---

## 📞 Quick Reference

### Meeting Controls:

| Icon | Meaning | Action |
|------|---------|--------|
| 🎥 Blue | Camera ON | Click to turn OFF |
| 🎥 Red | Camera OFF | Click to turn ON |
| 🎤 Blue | Mic ON | Click to MUTE |
| 🎤 Red | Mic MUTED | Click to UNMUTE |
| 🖥️ | Screen Share | Click to SHARE |
| ✋ | Raise Hand | Click to RAISE |
| 😊 | Reactions | Click for EMOJI |
| 💬 | Chat | Click to OPEN |
| 👥 | Participants | Click to VIEW |
| ❌ Red | Leave | Click to EXIT |

---

## 🎯 Success Checklist

You're ready when:

- ✅ You can see yourself in lobby
- ✅ Camera icon is blue
- ✅ Microphone icon is blue
- ✅ You can hear yourself
- ✅ Video is clear
- ✅ Audio is clear
- ✅ No echo (using headphones)
- ✅ Good lighting
- ✅ Stable internet

---

## 🎉 You're All Set!

**Now you can:**
- ✅ See yourself and others
- ✅ Hear and be heard
- ✅ Share your screen
- ✅ Chat with participants
- ✅ Use all features

**Enjoy your meeting!** 🌐✨

---

**Remember:** The most common fix is simply clicking "Allow" in your browser's address bar and refreshing the page!

**ConnectSphere** - Clear Video, Clear Audio, Clear Communication
