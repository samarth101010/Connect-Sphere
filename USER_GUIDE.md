# ConnectSphere User Guide 📖

## Complete Guide to Using ConnectSphere Video Conferencing

---

## 🚀 Quick Start

### Step 1: Sign Up / Sign In

1. Open **http://localhost:3000** in your browser
2. Click **"Get Started"** or **"Login"**
3. **New User?**
   - Click **"Sign Up"** tab
   - Enter your Full Name
   - Choose a Username
   - Create a Password
   - Confirm Password
   - Click **"Create Account"**
4. **Existing User?**
   - Click **"Sign In"** tab
   - Enter Username
   - Enter Password
   - Click **"Sign In"**

### Step 2: Join or Create a Meeting

1. After login, you'll see the **Home Dashboard**
2. **To Join a Meeting:**
   - Enter the meeting code (e.g., "test123")
   - Click **"Join"** button
3. **To Create a Meeting:**
   - Enter any unique code (e.g., "mymeeting")
   - Click **"Join"** to create it

### Step 3: Setup Your Camera & Microphone

1. You'll enter the **Lobby/Waiting Room**
2. **Enter Your Name** (how others will see you)
3. **Test Your Devices:**
   - You should see yourself in the preview
   - Click camera icon to turn video on/off
   - Click microphone icon to turn audio on/off
4. Click **"Join Now"** when ready

### Step 4: You're In the Meeting! 🎉

---

## 🎥 Camera & Audio Troubleshooting

### ❌ Can't See Your Face?

#### Solution 1: Grant Browser Permissions

**Chrome/Edge:**
1. Look for camera icon in address bar (top right)
2. Click it
3. Select **"Always allow"** for camera and microphone
4. Click **"Done"**
5. Refresh the page (F5)

**Firefox:**
1. Look for camera icon in address bar
2. Click the **"X"** to unblock
3. Select **"Allow"** for camera and microphone
4. Refresh the page

**Safari:**
1. Go to **Safari > Settings > Websites**
2. Click **Camera** and **Microphone**
3. Set to **"Allow"** for localhost
4. Refresh the page

#### Solution 2: Check Camera is Not in Use

1. **Close other apps** that might be using your camera:
   - Zoom, Skype, Teams, Discord
   - Other browser tabs with video calls
   - Camera app
2. **Restart your browser**
3. Try again

#### Solution 3: Check Camera Settings

**Windows:**
1. Press **Windows + I** (Settings)
2. Go to **Privacy & Security > Camera**
3. Make sure **"Camera access"** is ON
4. Make sure **"Let apps access your camera"** is ON
5. Scroll down and enable for your browser

**Mac:**
1. Go to **System Preferences > Security & Privacy**
2. Click **Camera** tab
3. Check the box next to your browser
4. Restart browser

#### Solution 4: Use HTTPS (For Production)

- Camera/microphone require HTTPS in production
- For local development, http://localhost works
- For deployment, use HTTPS

### 🔇 Can't Hear or Be Heard?

#### Check Microphone

1. **In Lobby:**
   - Click microphone icon to turn ON (should be blue)
   - Speak and check if you see audio levels

2. **Browser Permissions:**
   - Same as camera permissions above
   - Make sure microphone is allowed

3. **System Settings:**
   - **Windows:** Settings > System > Sound > Input
   - **Mac:** System Preferences > Sound > Input
   - Make sure correct microphone is selected

4. **Check Volume:**
   - Make sure microphone is not muted
   - Increase input volume if needed

#### Check Speakers

1. **Test your speakers** with other apps (YouTube, music)
2. **Check browser volume** (not muted)
3. **Check system volume**
4. **Try headphones** if speakers don't work

---

## 🎮 Meeting Controls Guide

### Control Bar (Bottom of Screen)

#### 🎥 Camera Button
- **Blue/White**: Camera is ON
- **Red**: Camera is OFF
- **Click** to toggle video on/off
- **Tip:** Turn off to save bandwidth

#### 🎤 Microphone Button
- **Blue/White**: Microphone is ON
- **Red**: Microphone is OFF (muted)
- **Click** to mute/unmute
- **Tip:** Mute when not speaking

#### 🖥️ Screen Share Button
- **Click** to share your screen
- **Choose** what to share:
  - Entire screen
  - Application window
  - Browser tab
- **Click again** to stop sharing

#### ✋ Raise Hand Button
- **Click** to raise your hand
- **Yellow** when raised
- **Click again** to lower hand
- **Use** to signal you want to speak

#### 😊 Reactions Button
- **Click** to open reaction menu
- **Choose** an emoji:
  - 👍 Thumbs up
  - ❤️ Heart
  - 😂 Laugh
  - 👏 Clap
  - 🎉 Celebrate
- **Floats up** on screen for everyone

#### 👥 Participants Button
- **Click** to see participant list
- **Shows** everyone in the meeting
- **See** who's online

#### 💬 Chat Button
- **Click** to open chat panel
- **Type** messages to everyone
- **Press Enter** to send
- **Badge** shows unread messages

#### 🔄 View Mode Button
- **Grid View**: See everyone equally
- **Spotlight View**: Focus on active speaker
- **Click** to toggle between modes

#### ❌ Leave Button (Red)
- **Click** to leave the meeting
- **Confirms** before leaving
- **Closes** all connections

---

## 💬 Using Chat

### Send a Message

1. **Click** the chat icon (💬)
2. **Type** your message in the text box
3. **Press Enter** or click **"Send"**
4. **Everyone** in the meeting will see it

### View Messages

1. **Chat panel** shows all messages
2. **Sender name** appears above each message
3. **Auto-scrolls** to new messages
4. **Badge** on chat icon shows unread count

### Close Chat

1. **Click** the X button in chat header
2. **Or click** chat icon again

---

## 👥 Managing Participants

### View Participants

1. **Click** the participants icon (👥)
2. **See** list of everyone in meeting
3. **Shows** participant count

### Participant Panel Shows:

- Your name (marked as "You")
- Other participants
- Total count
- Join order

---

## 🎨 Video Layout Modes

### Grid View (Default)

- **Shows** all participants in a grid
- **Equal size** for everyone
- **Best for** small to medium meetings
- **Automatically adjusts** based on participant count

### Spotlight View

- **Large view** of active speaker
- **Thumbnails** of other participants below
- **Best for** presentations or large meetings
- **Click** thumbnail to spotlight someone

---

## 📊 Meeting Information

### Top Bar Shows:

- **Meeting Timer**: How long you've been in the meeting
- **Participant Count**: Number of people in the meeting
- **Format**: HH:MM:SS

---

## 🔧 Common Issues & Solutions

### Issue: Black Screen Instead of Video

**Solutions:**
1. ✅ Check camera permissions (see above)
2. ✅ Make sure camera is not covered
3. ✅ Try different browser (Chrome recommended)
4. ✅ Restart browser
5. ✅ Check camera works in other apps

### Issue: Echo or Feedback

**Solutions:**
1. ✅ Use headphones (best solution)
2. ✅ Mute when not speaking
3. ✅ Reduce speaker volume
4. ✅ Move away from speakers

### Issue: Choppy Video or Audio

**Solutions:**
1. ✅ Check internet connection
2. ✅ Close other apps/tabs
3. ✅ Turn off video to save bandwidth
4. ✅ Move closer to WiFi router
5. ✅ Use wired connection if possible

### Issue: Can't Join Meeting

**Solutions:**
1. ✅ Check you're logged in
2. ✅ Verify meeting code is correct
3. ✅ Check internet connection
4. ✅ Try refreshing the page
5. ✅ Clear browser cache

### Issue: Other Participants Can't See/Hear Me

**Solutions:**
1. ✅ Check your camera/mic are ON (not red)
2. ✅ Check browser permissions
3. ✅ Ask others to refresh their page
4. ✅ Leave and rejoin the meeting

### Issue: I Can't See/Hear Others

**Solutions:**
1. ✅ Check your speakers/headphones
2. ✅ Check system volume
3. ✅ Refresh the page
4. ✅ Check internet connection
5. ✅ Try different browser

---

## 💡 Pro Tips

### For Best Quality:

1. **Use Chrome or Edge** (best WebRTC support)
2. **Use headphones** (prevents echo)
3. **Good lighting** (face the light source)
4. **Stable internet** (WiFi or wired)
5. **Close unnecessary apps** (save bandwidth)

### For Better Experience:

1. **Mute when not speaking** (reduces noise)
2. **Use reactions** instead of interrupting
3. **Raise hand** to signal you want to speak
4. **Use chat** for questions/comments
5. **Test devices** in lobby before joining

### For Privacy:

1. **Turn off video** when needed
2. **Mute microphone** when not speaking
3. **Check background** before turning on video
4. **Use unique meeting codes**
5. **Don't share meeting codes publicly**

---

## 🎯 Step-by-Step: Your First Meeting

### Complete Walkthrough

**1. Open ConnectSphere**
```
http://localhost:3000
```

**2. Sign In**
- Click "Login"
- Enter username and password
- Click "Sign In"

**3. Create/Join Meeting**
- Enter meeting code: "test123"
- Click "Join"

**4. Lobby Setup**
- Enter your name: "John"
- See yourself in preview
- Camera icon should be blue (ON)
- Microphone icon should be blue (ON)
- Click "Join Now"

**5. In the Meeting**
- You should see yourself in bottom-right corner
- Control bar at bottom
- Timer at top showing 00:00:00

**6. Test Features**
- Click camera icon → video turns off
- Click again → video turns on
- Click microphone → muted
- Click again → unmuted
- Click chat → panel opens
- Type "Hello!" → press Enter
- Click reactions → choose 👍

**7. Invite Someone**
- Share meeting code: "test123"
- They join at: http://localhost:3000/test123
- You'll see them appear in the grid

**8. Leave Meeting**
- Click red phone icon (Leave)
- Confirm you want to leave
- Returns to home page

---

## 🌐 Browser Compatibility

### Recommended Browsers:

✅ **Chrome** (Best support)
✅ **Edge** (Chromium-based)
✅ **Firefox** (Good support)
✅ **Safari** (Mac only, limited features)

### Not Supported:

❌ Internet Explorer
❌ Old browser versions
❌ Mobile browsers (limited support)

---

## 📱 Mobile Usage

### Current Status:
- ⚠️ Limited mobile support
- ✅ Works on tablets
- ⚠️ Phone support experimental

### For Best Mobile Experience:
1. Use landscape orientation
2. Use latest browser version
3. Ensure good WiFi connection
4. Close other apps

---

## 🔐 Privacy & Security

### Your Data:
- ✅ Video/audio is peer-to-peer (not stored)
- ✅ Chat messages stored only during meeting
- ✅ Passwords are encrypted
- ✅ No recording without consent

### Best Practices:
1. Use strong passwords
2. Don't share meeting codes publicly
3. Use unique codes for private meetings
4. Log out when done
5. Close browser tab after meeting

---

## 🆘 Still Having Issues?

### Quick Checklist:

- [ ] Browser permissions granted?
- [ ] Camera/mic working in other apps?
- [ ] Using supported browser?
- [ ] Internet connection stable?
- [ ] Other apps closed?
- [ ] Page refreshed?
- [ ] Logged in correctly?

### Get Help:

1. **Check this guide** thoroughly
2. **Try different browser**
3. **Restart computer**
4. **Check system settings**
5. **Contact support** if still stuck

---

## 📞 Support

### Common Questions:

**Q: Why can't I see myself?**
A: Check camera permissions and make sure camera is not in use by another app.

**Q: Why is there an echo?**
A: Use headphones or mute when not speaking.

**Q: Why is video choppy?**
A: Check internet connection and close other apps.

**Q: Can I record meetings?**
A: Recording feature coming soon!

**Q: How many people can join?**
A: Currently optimized for up to 10 participants.

**Q: Is it free?**
A: Yes! ConnectSphere is completely free.

---

## 🎓 Video Tutorial (Text Version)

### Tutorial: Hosting Your First Meeting

**Scenario:** You want to host a team meeting

**Step 1: Prepare**
- Close unnecessary apps
- Test camera/mic
- Prepare meeting agenda
- Choose meeting code: "team-meeting-jan8"

**Step 2: Start Meeting**
- Login to ConnectSphere
- Enter code: "team-meeting-jan8"
- Click "Join"
- Setup in lobby
- Click "Join Now"

**Step 3: Share Meeting**
- Share code with team: "team-meeting-jan8"
- Or share full URL: http://localhost:3000/team-meeting-jan8

**Step 4: Manage Meeting**
- Greet participants as they join
- Use chat for agenda
- Use reactions for feedback
- Mute when not speaking

**Step 5: End Meeting**
- Thank everyone
- Click "Leave" button
- Meeting ends for you (others can continue)

---

## 🎉 You're Ready!

You now know how to:
- ✅ Sign up and login
- ✅ Join and create meetings
- ✅ Use camera and microphone
- ✅ Share your screen
- ✅ Chat with participants
- ✅ Use reactions and raise hand
- ✅ Troubleshoot common issues

**Enjoy using ConnectSphere!** 🌐✨

---

**Need more help?** Re-read the relevant section or try the troubleshooting steps.

**ConnectSphere** - Connect Seamlessly, Collaborate Effortlessly
