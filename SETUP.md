# Quick Setup Guide

This guide will help you set up this CI/CD template in under 5 minutes.

## Prerequisites

- GitHub account
- Accounts with:
  - [SonarCloud](https://sonarcloud.io) (free for public repos)
  - [Snyk](https://snyk.io) (free tier available)

## Step-by-Step Setup

### 1. Create Repository from Template

Click the **"Use this template"** button at the top of this repository to create a new repository.

### 2. Clone Your New Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
```

### 3. Set Up SonarCloud

1. Go to [SonarCloud](https://sonarcloud.io) and sign in with GitHub
2. Click **"+"** → **"Analyze new project"**
3. Select your repository
4. Click **"Set Up"**
5. Choose **"With GitHub Actions"**
6. Copy your **Organization Key** and **Project Key**
7. Generate a token:
   - Click your profile → **My Account** → **Security**
   - Generate a new token
   - Copy the token

8. Add the token to GitHub:
   - Go to your repo → **Settings** → **Secrets and variables** → **Actions**
   - Click **"New repository secret"**
   - Name: `SONAR_TOKEN`
   - Value: Paste your token

9. Update `sonar-project.properties`:
   ```properties
   sonar.organization=YOUR-ORG-KEY
   sonar.projectKey=YOUR-PROJECT-KEY
   sonar.projectName=Your Project Name
   ```

### 4. Set Up Snyk

1. Go to [Snyk](https://snyk.io) and sign up with GitHub
2. Click your profile → **Account Settings**
3. Under **General**, find **Auth Token**
4. Click **"Click to show"** and copy your API token
5. Add to GitHub:
   - Your repo → **Settings** → **Secrets and variables** → **Actions**
   - Click **"New repository secret"**
   - Name: `SNYK_TOKEN`
   - Value: Paste your token

### 5. Test the Setup

1. Create a new branch:
   ```bash
   git checkout -b test-ci-setup
   ```

2. Make a small change:
   ```bash
   echo "# Test" >> README.md
   git add README.md
   git commit -m "Test CI setup"
   git push -u origin test-ci-setup
   ```

3. Create a Pull Request on GitHub

4. Watch the checks run! You should see:
   - ✅ SonarCloud Analysis
   - ✅ Snyk Security Scan
   - ✅ Semgrep Security Scan

### 6. (Optional) Set Up Branch Protection

1. Go to **Settings** → **Branches**
2. Click **"Add rule"** for `main` branch
3. Check **"Require status checks to pass before merging"**
4. Select:
   - SonarCloud Scan
   - Snyk Vulnerability Scan
   - Semgrep Scan
5. Save changes

## Customizing for Your Language

### If You're Using Python Instead of Node.js

1. Delete `package.json` and `package-lock.json`
2. Create `requirements.txt`:
   ```
   flask==3.0.0
   pytest==7.4.0
   ```

3. Edit `.github/workflows/*.yml`:
   - Comment out the Node.js sections
   - Uncomment the Python sections

4. Update `sonar-project.properties`:
   ```properties
   sonar.python.version=3.11
   ```

5. Update `.github/dependabot.yml`:
   - Comment out npm section
   - Uncomment pip section

### If You're Using Java/Maven

1. Delete `package.json` and `package-lock.json`
2. Add your `pom.xml`
3. Edit workflows to use Java/Maven setup sections
4. Update `sonar-project.properties` for Java

## Troubleshooting

### Workflows Failing with "Secret not found"

Make sure you added both secrets:
- `SONAR_TOKEN`
- `SNYK_TOKEN`

Names are case-sensitive!

### SonarCloud Says "Project Not Found"

Make sure `sonar-project.properties` has the correct:
- `sonar.organization` (your org key from SonarCloud)
- `sonar.projectKey` (your project key from SonarCloud)

### Checks Not Running

Workflows only run on **pull requests**, not direct pushes to main.

## Next Steps

- Review the full [README.md](README.md) for detailed documentation
- Add your actual application code
- Customize security thresholds
- Set up branch protection rules
- Invite team members to collaborate

## Need Help?

- Check the [README.md](README.md) for full documentation
- Review [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
- Open an issue if you find a bug

---

Happy coding! 🚀
