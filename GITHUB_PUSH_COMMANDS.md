# Git Commands for GitHub Deployment

## 🚀 Push to GitHub and Run CI/CD Pipeline

### Step 1: Initialize Git Repository
```bash
cd /Users/Asati_Bhanu/Desktop/BGMI
git init
```

### Step 2: Add Remote Repository
```bash
git remote add origin https://github.com/BHANUASATI/Team_X_Rusher_Battalion_Squad.git
```

### Step 3: Create New Branch
```bash
git checkout -b main
```

### Step 4: Add All Files
```bash
git add .
```

### Step 5: Commit Changes
```bash
git commit -m "Initial BGMI website with CI/CD pipeline"
```

### Step 6: Push to GitHub
```bash
git push -u origin main
```

## 📋 Complete Commands (Copy & Paste)

```bash
# Navigate to your project directory
cd /Users/Asati_Bhanu/Desktop/BGMI

# Initialize git
git init

# Add remote
git remote add origin https://github.com/BHANUASATI/Team_X_Rusher_Battalion_Squad.git

# Create and switch to main branch
git checkout -b main

# Add all files
git add .

# Commit
git commit -m "Initial BGMI website with CI/CD pipeline"

# Push to GitHub
git push -u origin main
```

## 🔧 After Push

### Enable GitHub Pages
1. Go to: https://github.com/BHANUASATI/Team_X_Rusher_Battalion_Squad
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Source: **Deploy from a branch**
5. Branch: **main** and folder: **/(root)**
6. Click **Save**

### Check CI/CD Pipeline
1. Go to **Actions** tab
2. Click **Deploy BGMI Website** workflow
3. Watch the build process
4. Wait for deployment to complete

## 🌐 Your Website URL

After successful deployment:
```
https://BHANUASATI.github.io/Team_X_Rusher_Battalion_Squad
```

## 🔍 Troubleshooting

### If Push Fails:
```bash
# Force push (if needed)
git push -f origin main
```

### If Workflow Fails:
1. Check Actions tab for errors
2. Verify all files are in correct folders
3. Check Jekyll configuration

### If Pages Not Working:
1. Ensure repository is **Public**
2. Check GitHub Pages settings
3. Wait a few minutes for propagation

## ✅ Success Indicators

- ✅ Push completes without errors
- ✅ GitHub Actions workflow runs
- ✅ Build completes successfully
- ✅ Website is live at the URL above

Your BGMI website will be automatically deployed with every push to the main branch!
