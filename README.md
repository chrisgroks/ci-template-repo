# Enterprise CI/CD Template Repository

A production-ready GitHub template repository with enterprise-grade security and quality checks. This template includes automated workflows for code quality analysis, security scanning, and dependency management using industry-standard tools.

## 🚀 What's Included

This template integrates four powerful tools that enterprises commonly use:

| Tool | Purpose | Cost |
|------|---------|------|
| **[SonarCloud](https://sonarcloud.io)** | Comprehensive code quality and security analysis | Free for public repos |
| **[Snyk](https://snyk.io)** | Dependency vulnerability scanning and SAST | Free tier available |
| **[Semgrep](https://semgrep.dev)** | Fast, customizable static analysis | Free for CI use |
| **[Dependabot](https://github.com/dependabot)** | Automated dependency updates | Built into GitHub (free) |

### Key Features

- ✅ **Runs on every pull request** - Catch issues before they reach production
- ✅ **Zero infrastructure required** - All tools are cloud-based or GitHub-native
- ✅ **Language agnostic** - Supports JavaScript, Python, Java, Go, and more
- ✅ **Enterprise-ready** - Production-grade security and quality standards
- ✅ **Easy to customize** - Well-documented configuration with examples
- ✅ **Free for demos** - All tools have free tiers for public repositories

## 📋 Quick Start

### 1. Create a New Repository from This Template

Click the **"Use this template"** button at the top of this repository to create your own copy.

### 2. Set Up Tool Accounts

You'll need to create free accounts with the following services:

- **SonarCloud**: [sonarcloud.io](https://sonarcloud.io) (sign in with GitHub)
- **Snyk**: [snyk.io](https://snyk.io) (sign up with GitHub)
- **Semgrep** (optional): [semgrep.dev](https://semgrep.dev) (for dashboard access)

### 3. Configure Required Secrets

Add the following secrets to your GitHub repository:

#### How to Add Secrets to GitHub
1. Go to your repository on GitHub
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add each secret below

#### Required Secrets

##### `SONAR_TOKEN`
1. Sign in to [SonarCloud](https://sonarcloud.io)
2. Click **+** → **Analyze new project**
3. Import your repository
4. Go to **My Account** → **Security**
5. Generate a new token
6. Copy the token and add it as `SONAR_TOKEN` in GitHub

##### `SNYK_TOKEN`
1. Sign in to [Snyk](https://snyk.io)
2. Go to **Account Settings** (click your profile icon)
3. Navigate to **General** → **Auth Token**
4. Click **Click to show** and copy your API token
5. Add it as `SNYK_TOKEN` in GitHub

**Note**: `GITHUB_TOKEN` is automatically provided by GitHub Actions - no setup needed!

#### Optional Secrets

##### `SEMGREP_APP_TOKEN` (Optional)
Only needed if you want to use Semgrep Cloud dashboard for tracking findings over time.
1. Sign in to [Semgrep](https://semgrep.dev)
2. Create a new project
3. Get your API token from project settings
4. Add it as `SEMGREP_APP_TOKEN` in GitHub

### 4. Update SonarCloud Configuration

Edit `sonar-project.properties` and replace the placeholder values:

```properties
sonar.organization=your-org-name        # Your SonarCloud organization
sonar.projectKey=your-project-key      # Your project key from SonarCloud
sonar.projectName=Your Project Name    # Display name for your project
```

You can find these values in your SonarCloud project settings after importing your repository.

### 5. Customize for Your Language/Stack

The workflows default to **Node.js/npm**. To use a different language:

1. Open the workflow files in `.github/workflows/`
2. Comment out the Node.js setup section
3. Uncomment the section for your language (Python, Java, Go, etc.)
4. Update `sonar-project.properties` with language-specific settings
5. Update `.github/dependabot.yml` to match your package ecosystem

See the [Customization Guide](#-customization-guide) below for detailed instructions.

### 6. Test the Setup

1. Create a new branch: `git checkout -b test-ci`
2. Make a small change to any file
3. Push and create a pull request
4. Watch the checks run automatically!

All checks should appear in the **Checks** tab of your pull request.

---

## 📚 What Each Tool Does

### SonarCloud - Code Quality & Security

**Analyzes your code for:**
- 🐛 Bugs and code smells
- 🔒 Security vulnerabilities and hotspots
- 📊 Code coverage and maintainability
- 🎯 Technical debt tracking
- 🔄 Pull request decoration with inline comments

**Supports 25+ languages** including JavaScript, TypeScript, Python, Java, C#, Go, Ruby, PHP, and more.

**Dashboard**: View detailed analysis at [sonarcloud.io](https://sonarcloud.io)

### Snyk - Dependency & Code Security

**Scans for:**
- 📦 Known vulnerabilities in dependencies (CVEs)
- 🔍 Security issues in your own code (SAST)
- 🐳 Container image vulnerabilities (optional)
- ⚖️ License compliance issues
- 🔔 Real-time security alerts

**Popular with security-conscious enterprises** - trusted by thousands of companies.

**Dashboard**: View findings at [snyk.io](https://snyk.io)

### Semgrep - Fast Static Analysis

**Features:**
- ⚡ Lightning-fast scans (completes in seconds)
- 🛡️ Security-focused rulesets (OWASP Top 10, CWE)
- 🎯 High signal, low noise (minimal false positives)
- 🔧 Custom rule creation supported
- 🌐 Language-agnostic pattern matching
- 🔒 Runs entirely in CI (no code sent externally by default)

**Dashboard**: Optional integration with [semgrep.dev](https://semgrep.dev)

### Dependabot - Automated Dependency Updates

**Provides:**
- 🔄 Automatic pull requests for dependency updates
- 🚨 Security vulnerability alerts
- 📅 Configurable update schedules
- 🎯 Support for multiple package ecosystems
- ✅ Can auto-merge low-risk updates

**Built into GitHub** - No external setup required!

---

## 🎨 Customization Guide

### For Different Languages

#### JavaScript/TypeScript (Default)
The template works out of the box for Node.js projects. No changes needed!

#### Python
1. **Update workflows** (`.github/workflows/*.yml`):
   - Comment out Node.js setup sections
   - Uncomment Python setup sections
   
2. **Update `sonar-project.properties`**:
   ```properties
   sonar.python.version=3.11
   sonar.python.coverage.reportPaths=coverage.xml
   ```

3. **Update `.github/dependabot.yml`**:
   - Comment out npm section
   - Uncomment pip section

4. **Create `requirements.txt`** with your dependencies

#### Java/Maven
1. **Update workflows**:
   - Comment out Node.js setup
   - Uncomment Java/Maven setup

2. **Update `sonar-project.properties`**:
   ```properties
   sonar.java.source=17
   sonar.java.binaries=target/classes
   sonar.coverage.jacoco.xmlReportPaths=target/site/jacoco/jacoco.xml
   ```

3. **Update `.github/dependabot.yml`**:
   - Comment out npm section
   - Uncomment maven section

#### Go
1. **Update workflows**:
   - Comment out Node.js setup
   - Uncomment Go setup

2. **Update `sonar-project.properties`**:
   ```properties
   sonar.go.coverage.reportPaths=coverage.out
   ```

3. **Update `.github/dependabot.yml`**:
   - Comment out npm section
   - Uncomment gomod section

#### Other Languages
The workflows include commented examples for Ruby, Docker, and more. Follow the same pattern as above.

---

### Adjusting Security Thresholds

#### Make Checks More Strict
**Snyk** - Fail on medium severity or higher:
```yaml
args: --severity-threshold=medium
```

**Semgrep** - Treat warnings as errors:
```yaml
run: semgrep scan --config=auto --error
```

**SonarCloud** - Configure quality gates in the SonarCloud dashboard:
1. Go to Project Settings → Quality Gate
2. Adjust thresholds for coverage, bugs, vulnerabilities, etc.

#### Make Checks More Lenient
**Snyk** - Only fail on critical issues:
```yaml
args: --severity-threshold=critical
```

**Semgrep** - Allow findings but still report:
```yaml
run: semgrep scan --config=auto || true
```

**Any check** - Use `continue-on-error: true` to report but not fail:
```yaml
- name: Run scan
  run: your-scan-command
  continue-on-error: true  # Won't fail the build
```

---

### Disabling Specific Checks

If you don't need a particular tool:

1. **Delete or rename the workflow file**:
   ```bash
   # Disable Semgrep
   rm .github/workflows/semgrep.yml
   
   # Or rename to disable without deleting
   mv .github/workflows/semgrep.yml .github/workflows/semgrep.yml.disabled
   ```

2. **Remove from branch protection rules** (if configured):
   - Go to Settings → Branches
   - Edit your branch protection rule
   - Uncheck the disabled workflow

---

### Adding Custom Semgrep Rules

Create a `.semgrep/` directory with your custom rules:

```yaml
# .semgrep/custom-rules.yml
rules:
  - id: no-console-log
    pattern: console.log(...)
    message: "Remove console.log before committing"
    languages: [javascript, typescript]
    severity: WARNING
```

Update the Semgrep workflow to use your rules:
```yaml
run: semgrep scan --config=.semgrep/custom-rules.yml
```

---

## 🔒 Branch Protection Setup (Recommended)

Enforce these checks before allowing code to merge:

1. Go to **Settings** → **Branches**
2. Click **Add rule** or edit existing rule for `main`/`master`
3. Check **Require status checks to pass before merging**
4. Search for and select:
   - ✅ SonarCloud Scan
   - ✅ Snyk Vulnerability Scan  
   - ✅ Semgrep Scan
5. Check **Require branches to be up to date before merging**
6. (Optional) Check **Require pull request reviews before merging**
7. Click **Create** or **Save changes**

Now all checks must pass before code can be merged!

---

## 🐛 Troubleshooting

### "SONAR_TOKEN not found" or "SNYK_TOKEN not found"

**Problem**: The workflow is failing because secrets aren't configured.

**Solution**:
1. Follow the [Configure Required Secrets](#3-configure-required-secrets) section above
2. Make sure you added the secrets to **this repository**, not your GitHub account
3. Secret names are case-sensitive: use `SONAR_TOKEN` not `sonar_token`

### "Organization/Project Key not found" in SonarCloud

**Problem**: The values in `sonar-project.properties` don't match your SonarCloud setup.

**Solution**:
1. Go to your project in [SonarCloud](https://sonarcloud.io)
2. Click **Project Settings** → **General**
3. Copy the exact values for `Organization Key` and `Project Key`
4. Update `sonar-project.properties` with these values

### Snyk failing with "Missing dependencies"

**Problem**: Dependencies aren't being installed correctly.

**Solution**:
1. Make sure you have a `package.json`/`requirements.txt`/`pom.xml` etc.
2. Check that the correct language setup is uncommented in the workflow
3. Verify the install command matches your project (`npm ci` vs `npm install`)

### Workflows not triggering on pull requests

**Problem**: Workflows only trigger on push to main.

**Solution**:
1. Workflows only run on pull requests (by design)
2. Create a PR from a feature branch to see the checks
3. Direct pushes to `main` won't trigger these checks

### Semgrep finding too many issues

**Problem**: Semgrep is too strict for your codebase.

**Solution**:
1. Start with fewer rulesets: remove `p/owasp-top-ten` temporarily
2. Use `.semgrep_ignore` to exclude specific findings
3. Adjust the severity threshold in the workflow

---

## 🎯 Demo Tips

### For Demonstrations

1. **Show the PR checks in action**:
   - Create a PR with a known vulnerability (e.g., old dependency)
   - Point out the inline comments from tools
   - Show the detailed dashboards

2. **Highlight the dashboards**:
   - SonarCloud: Show the quality gate and metrics
   - Snyk: Show the dependency tree and fix recommendations
   - GitHub Security: Show the aggregated SARIF results

3. **Demonstrate failure scenarios**:
   - Introduce a security issue (e.g., hardcoded password)
   - Show how the checks fail and block the merge
   - Show how to fix and get green checks

4. **Show branch protection**:
   - Try to merge a PR with failing checks (if branch protection is on)
   - Demonstrate that dangerous code can't be merged

### Setting Up a Demo App

Create a simple app with intentional issues:

```javascript
// app.js - Example with vulnerabilities
const express = require('express');
const app = express();

// Security issue: No input validation
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  // Direct use without validation - Semgrep will catch this
  res.send(`User ID: ${userId}`);
});

// Add an old vulnerable dependency
// npm install express@4.0.0  (very old version - Snyk will flag)

app.listen(3000);
```

---

## 📊 Viewing Results

### GitHub Pull Request

All checks appear in the **Checks** tab of your PR:
- ✅ or ❌ status for each tool
- Inline annotations on specific lines of code
- Links to detailed reports

### Tool Dashboards

- **SonarCloud**: https://sonarcloud.io/projects
- **Snyk**: https://app.snyk.io/projects
- **Semgrep** (optional): https://semgrep.dev/orgs/-/projects
- **Dependabot**: GitHub **Security** tab → **Dependabot alerts**

### GitHub Security Tab

Aggregated security findings from all tools:
1. Go to your repository
2. Click **Security** tab
3. View **Code scanning alerts** for aggregated SARIF results

---

## 🔄 Keeping the Template Updated

### Update GitHub Actions

Dependabot will automatically create PRs to update the GitHub Actions in your workflows.

### Update Tool Configurations

Periodically review:
- Security rulesets for new vulnerabilities
- Quality gate thresholds as your codebase matures
- Dependency update frequency in Dependabot config

---

## 🤝 Contributing

Found a bug or have a suggestion? Please open an issue or submit a pull request!

### Potential Improvements

- Add more language examples
- Include performance testing workflows
- Add custom Semgrep rules for common patterns
- Create language-specific branches

---

## 📄 License

This template is available under the [MIT License](LICENSE).

---

## 🌟 Why Use This Template?

### For Development Teams
- **Save time** - Don't set up CI from scratch for every project
- **Best practices** - Learn from enterprise-grade configurations
- **Consistent quality** - Same checks across all projects
- **Easy onboarding** - New projects start with security built in

### For Security Teams
- **Shift left** - Catch vulnerabilities before production
- **Compliance** - Automated checks for security standards
- **Visibility** - Centralized dashboards for all findings
- **Continuous monitoring** - Dependabot keeps dependencies updated

### For Demos and Proof of Concepts
- **Quick setup** - Running in minutes, not hours
- **Free tools** - No budget approval needed for demos
- **Professional** - Shows enterprise-grade practices
- **Customizable** - Easy to adapt for customer requirements

---

## 📞 Support

- **Tool Documentation**:
  - [SonarCloud Docs](https://docs.sonarcloud.io)
  - [Snyk Docs](https://docs.snyk.io)
  - [Semgrep Docs](https://semgrep.dev/docs)
  - [Dependabot Docs](https://docs.github.com/en/code-security/dependabot)
  
- **GitHub Actions**:
  - [GitHub Actions Documentation](https://docs.github.com/en/actions)
  - [Workflow Syntax Reference](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions)

---

## 🎓 Additional Resources

### Learning More

- [OWASP Top 10](https://owasp.org/www-project-top-ten/) - Common security risks
- [CWE Top 25](https://cwe.mitre.org/top25/) - Most dangerous software weaknesses
- [GitHub Security Best Practices](https://docs.github.com/en/code-security/getting-started/github-security-features)

### Related Projects

- [CodeQL](https://codeql.github.com) - Deep semantic code analysis
- [Trivy](https://trivy.dev) - Comprehensive security scanner
- [OWASP Dependency-Check](https://owasp.org/www-project-dependency-check/) - Another dependency scanner

---

Made with ❤️ for better, more secure code.
