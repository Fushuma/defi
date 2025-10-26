# Contributing to FuDEFI

Thank you for your interest in contributing to FuDEFI! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear, descriptive title
- Detailed steps to reproduce the issue
- Expected behavior vs actual behavior
- Screenshots if applicable
- Your environment (browser, OS, wallet, etc.)

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:
- A clear description of the feature
- Use cases and benefits
- Any implementation ideas you have

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Test your changes** thoroughly
4. **Update documentation** if needed
5. **Commit your changes** with clear, descriptive messages
6. **Push to your fork** and submit a pull request

#### Pull Request Guidelines

- Keep changes focused and atomic
- Write clear commit messages
- Update tests if applicable
- Ensure all tests pass
- Follow the existing code style
- Update documentation for any changed functionality

## Development Setup

### Prerequisites

- Node.js 18.0.0 or higher
- npm 8.0.0 or higher
- Git

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/defi.git
cd defi

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Avoid `any` types when possible
- Define proper interfaces and types
- Use meaningful variable and function names

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper prop types
- Implement error boundaries where appropriate

### Styling

- Use Tailwind CSS for styling
- Follow the existing design patterns
- Ensure responsive design
- Test on multiple screen sizes

### Git Commit Messages

Follow the conventional commits specification:

```
type(scope): subject

body

footer
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Example:**
```
feat(swap): add slippage tolerance setting

Add user-configurable slippage tolerance for swaps with validation
and persistent storage.

Closes #123
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run contract tests
npm run test-contracts
```

### Writing Tests

- Write tests for new features
- Update tests for changed functionality
- Aim for good test coverage
- Test edge cases and error conditions

## Smart Contracts

### Contract Development

- Follow Solidity best practices
- Include comprehensive tests
- Document all functions
- Consider gas optimization
- Implement security measures

### Contract Testing

```bash
# Compile contracts
npm run compile-contracts

# Run contract tests
npm run test-contracts
```

## Documentation

- Update README.md for major changes
- Document new features and APIs
- Keep DEPLOYMENT.md updated
- Add inline comments for complex logic
- Update type definitions

## Review Process

1. **Automated Checks**: All PRs must pass automated tests
2. **Code Review**: At least one maintainer review required
3. **Testing**: Changes must be tested
4. **Documentation**: Documentation must be updated if needed

## Questions?

If you have questions:
- Check existing issues and documentation
- Create a new issue with the `question` label
- Join our community discussions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- GitHub contributors page
- Release notes (for significant contributions)
- Project documentation (for major features)

Thank you for contributing to FuDEFI! 🚀

