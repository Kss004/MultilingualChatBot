# Contributing to Multilingual Audio Chatbot

Thank you for your interest in contributing to our multilingual audio chatbot project! We welcome contributions from the community.

## 🚀 Getting Started

1. **Fork the Repository**: Click the "Fork" button on the top right of this repository
2. **Clone Your Fork**: 
   ```bash
   git clone https://github.com/your-username/MultiLingualChatBot.git
   cd MultiLingualChatBot
   ```
3. **Set Up Development Environment**: Follow the setup instructions in the README.md

## 🔧 Development Process

### Before You Start
- Check existing issues to see if your idea is already being worked on
- Create an issue to discuss major changes before implementing them
- Make sure you have the latest version: `git pull upstream main`

### Making Changes

1. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**:
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation if needed

3. **Test Your Changes**:
   ```bash
   # Backend tests
   pytest
   
   # Frontend tests
   cd frontend && npm test
   ```

4. **Commit Your Changes**:
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

## 📝 Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation updates
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
- `feat: add support for French language`
- `fix: resolve audio upload issue on mobile`
- `docs: update API documentation`

## 🧪 Testing

### Backend Testing
```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=main

# Test specific functionality
pytest -k "test_speech_to_text"
```

### Frontend Testing
```bash
cd frontend

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Type checking
npm run type-check
```

## 📋 Code Style

### Python (Backend)
- Follow PEP 8 style guidelines
- Use type hints where applicable
- Add docstrings for functions and classes
- Maximum line length: 88 characters (Black formatter)

### TypeScript/React (Frontend)
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Follow the existing component structure

### Formatting
```bash
# Backend formatting
black main.py
isort main.py

# Frontend formatting
cd frontend && npm run lint:fix
```

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Clear Description**: What happened vs. what you expected
2. **Steps to Reproduce**: Detailed steps to reproduce the issue
3. **Environment**: OS, Python version, Node.js version
4. **Error Messages**: Full error messages and stack traces
5. **Screenshots**: If applicable

Use this template:
```markdown
**Bug Description**
A clear description of the bug.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. See error

**Expected Behavior**
What you expected to happen.

**Actual Behavior**
What actually happened.

**Environment**
- OS: [e.g., macOS 12.0]
- Python: [e.g., 3.9.0]
- Node.js: [e.g., 18.0.0]
- Browser: [e.g., Chrome 95.0]

**Additional Context**
Any other context about the problem.
```

## 💡 Feature Requests

For new features:

1. **Check Existing Issues**: Make sure it's not already requested
2. **Describe the Problem**: What problem does this solve?
3. **Propose a Solution**: How should it work?
4. **Consider Alternatives**: What other solutions did you consider?

## 🔍 Code Review Process

1. **Submit Pull Request**: Create a PR with a clear description
2. **Automated Checks**: Ensure all CI checks pass
3. **Code Review**: Wait for maintainer review
4. **Address Feedback**: Make requested changes
5. **Merge**: PR will be merged once approved

### Pull Request Guidelines

- **Clear Title**: Descriptive title following commit message format
- **Description**: Explain what changes you made and why
- **Link Issues**: Reference related issues using "Fixes #123"
- **Tests**: Include tests for new functionality
- **Documentation**: Update docs if needed

## 🌍 Adding New Languages

To add support for a new language:

1. **Backend**: Add language code to supported formats in `main.py`
2. **Frontend**: Add language to the `LANGUAGES` array in `page.tsx`
3. **Documentation**: Update the README with the new language
4. **Testing**: Test speech recognition and synthesis

Example:
```typescript
// frontend/src/app/page.tsx
const LANGUAGES = [
  // ... existing languages
  { code: "fr-FR", label: "French" },
];
```

## 📚 Areas for Contribution

We welcome contributions in these areas:

- **🌐 New Language Support**: Add more languages
- **🎨 UI/UX Improvements**: Better design and user experience
- **🧪 Testing**: Increase test coverage
- **📖 Documentation**: Improve docs and examples
- **⚡ Performance**: Optimize audio processing
- **🔒 Security**: Enhance security features
- **📱 Mobile**: Improve mobile experience
- **🐳 DevOps**: Docker, CI/CD improvements

## 📞 Getting Help

- **Discord/Slack**: [Add your community links]
- **Issues**: Create an issue for questions
- **Email**: [Add maintainer email if applicable]

## 🙏 Recognition

Contributors will be:
- Added to the README contributors section
- Mentioned in release notes for significant contributions
- Given credit in the project documentation

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to make this project better! 🎉
