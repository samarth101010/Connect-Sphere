# MongoDB Setup Guide for ConnectSphere

## Quick Fix Options

### Option 1: Local MongoDB (Easiest for Development) ✅

#### Windows:
1. **Download MongoDB Community Server:**
   - Visit: https://www.mongodb.com/try/download/community
   - Download Windows installer
   - Run installer (use default settings)

2. **Start MongoDB:**
   ```cmd
   # MongoDB should start automatically as a service
   # To verify it's running:
   net start MongoDB
   ```

3. **Verify Connection:**
   ```cmd
   # Open MongoDB Shell
   mongosh
   # You should see: "Connected to: mongodb://localhost:27017"
   ```

4. **Your app is already configured!** Just restart the backend:
   ```bash
   cd BACKEND
   npm run dev
   ```

#### Mac:
```bash
# Install with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongosh
```

#### Linux:
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Verify
mongosh
```

---

### Option 2: MongoDB Atlas (Cloud - Free Tier) ☁️

If you prefer cloud database or don't want to install locally:

1. **Create Free Account:**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select region closest to you
   - Click "Create"

3. **Setup Access:**
   - **Database Access**: Create a user with password
   - **Network Access**: Add IP (use `0.0.0.0/0` for development)

4. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster.mongodb.net/`

5. **Update Backend:**
   Edit `BACKEND/src/app.js` line 25:
   ```javascript
   // Comment out local MongoDB
   // const connectionDb = await mongoose.connect("mongodb://localhost:27017/connectsphere")
   
   // Uncomment and update with YOUR connection string
   const connectionDb = await mongoose.connect("mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/connectsphere")
   ```

---

### Option 3: Docker (For Advanced Users) 🐳

```bash
# Run MongoDB in Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Your app will connect automatically to localhost:27017
```

---

## Verify Connection

After setting up MongoDB, test the connection:

```bash
cd BACKEND
npm run dev
```

You should see:
```
✅ MongoDB Connected! Host: localhost (or your Atlas host)
🚀 ConnectSphere Backend running on port 8000
```

---

## Troubleshooting

### Error: "ENOTFOUND" or "querySrv"
**Problem:** Can't reach MongoDB Atlas cluster
**Solutions:**
- Check internet connection
- Verify connection string is correct
- Check MongoDB Atlas IP whitelist
- Try local MongoDB instead

### Error: "connect ECONNREFUSED"
**Problem:** Local MongoDB not running
**Solutions:**
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

### Error: "Authentication failed"
**Problem:** Wrong username/password
**Solutions:**
- Check credentials in connection string
- Reset password in MongoDB Atlas
- Ensure special characters in password are URL-encoded

### Port 27017 Already in Use
**Problem:** Another process using MongoDB port
**Solutions:**
```bash
# Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :27017
kill -9 <PID>
```

---

## Recommended Setup for Development

**Best Option:** Local MongoDB
- ✅ Faster (no network latency)
- ✅ Works offline
- ✅ Free forever
- ✅ No configuration needed
- ✅ Already configured in your app!

**Just install MongoDB and run:**
```bash
cd BACKEND
npm run dev
```

---

## Production Setup

For production deployment:

1. **Use MongoDB Atlas** (recommended)
   - Automatic backups
   - Scaling
   - Security
   - Monitoring

2. **Use Environment Variables:**
   ```bash
   # Create .env file in BACKEND/
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/connectsphere
   PORT=8000
   ```

3. **Update app.js:**
   ```javascript
   import dotenv from 'dotenv';
   dotenv.config();
   
   const connectionDb = await mongoose.connect(process.env.MONGODB_URI)
   ```

---

## Quick Commands Reference

```bash
# Check if MongoDB is running (Windows)
net start | findstr MongoDB

# Check if MongoDB is running (Mac/Linux)
brew services list | grep mongodb
# or
sudo systemctl status mongodb

# Connect to MongoDB shell
mongosh

# View databases
show dbs

# Use ConnectSphere database
use connectsphere

# View collections
show collections

# View users
db.users.find()
```

---

## Need Help?

1. Check MongoDB installation: https://docs.mongodb.com/manual/installation/
2. MongoDB Atlas tutorial: https://docs.atlas.mongodb.com/getting-started/
3. Open an issue on GitHub

---

**ConnectSphere** - Now with easy MongoDB setup! 🚀
