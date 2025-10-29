# Contributing to Pacifica Copy Trading Bot

Thank you for your interest in contributing! We welcome contributions that improve the project while respecting the licensing terms.

## 📋 Guidelines

### What We Accept

We welcome contributions including:

- 🐛 **Bug fixes** - Help us squash bugs
- ✨ **Feature improvements** - Enhance existing functionality
- 📚 **Documentation** - Improve clarity and completeness
- 🧪 **Tests** - Increase code coverage
- 🎨 **UI/UX improvements** - Make the interface better
- ⚡ **Performance optimizations** - Speed things up
- 🔒 **Security enhancements** - Make it safer

### Before Contributing

1. **Check existing issues** - Someone might already be working on it
2. **Open an issue first** - Discuss major changes before implementing
3. **Follow the code style** - Match the existing TypeScript patterns
4. **Test your changes** - Ensure nothing breaks

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/PacificaTradingWebsite.git
cd PacificaTradingWebsite
```

### 2. Install Dependencies

```bash
# Backend
npm install

# Frontend
cd frontend
npm install
```

### 3. Set Up Environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 4. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

## 💻 Development Process

### Making Changes

1. **Write clean code** - Follow TypeScript best practices
2. **Add comments** - Explain complex logic
3. **Update docs** - If you change functionality
4. **Test thoroughly** - Both manually and with automated tests

### Commit Messages

Use clear, descriptive commit messages:

```
✅ Good:
- "Fix: Resolve WebSocket reconnection issue"
- "Feature: Add symbol multipliers to copy relationships"
- "Docs: Update admin dashboard documentation"

❌ Bad:
- "fixed stuff"
- "update"
- "changes"
```

### Code Style

- Use TypeScript strict mode
- Follow existing naming conventions
- Use async/await over promises chains
- Add types for all function parameters
- Use descriptive variable names

## 🔄 Pull Request Process

### 1. Update Your Fork

```bash
git fetch origin
git rebase origin/main
```

### 2. Push Your Changes

```bash
git push origin feature/your-feature-name
```

### 3. Open a Pull Request

- Use a clear, descriptive title
- Explain what changes you made and why
- Reference any related issues
- Include screenshots for UI changes
- Ensure all tests pass

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
How did you test this?

## Screenshots (if applicable)
Add screenshots here
```

## 🧪 Testing

### Run Tests

```bash
# Backend tests
npm run test:db

# Build check
npm run build
```

### Manual Testing

1. Start the backend: `npm run dev`
2. Start the frontend: `cd frontend && npm run dev`
3. Test your changes thoroughly
4. Check browser console for errors

## 📝 License Agreement

By contributing to this project, you agree that:

1. Your contributions will be licensed under the same [SOURCE-AVAILABLE LICENSE](./LICENSE)
2. You have the right to submit the contribution
3. You understand the restrictions on commercial use and redistribution
4. Your contributions may be used by the project maintainers

## ❓ Questions?

- Open an issue for questions about contributing
- Check existing issues and PRs for similar discussions
- Be respectful and constructive in all interactions

## 🙏 Thank You!

Every contribution, no matter how small, helps make this project better. We appreciate your time and effort!

---

**Note:** This is a source-available project with usage restrictions. Please review the [LICENSE](./LICENSE) before contributing.
