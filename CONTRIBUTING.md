# Contributing to CI Template Repository

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## How to Contribute

### Reporting Issues

If you find a bug or have a suggestion:

1. Check if the issue already exists in the [Issues](../../issues) section
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Your environment (OS, language version, etc.)

### Suggesting Enhancements

We welcome suggestions for:

- Additional language support examples
- New security tools integration
- Workflow improvements
- Documentation enhancements
- Performance optimizations

### Pull Requests

1. **Fork the repository** and create a new branch from `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following our guidelines:
   - Keep changes focused and atomic
   - Follow existing code style and patterns
   - Add comments for complex logic
   - Update documentation if needed

3. **Test your changes**:
   - Ensure all workflows still function
   - Test with at least one language example
   - Verify documentation is accurate

4. **Commit your changes** with clear messages:
   ```bash
   git commit -m "Add Python example for SonarCloud workflow"
   ```

5. **Push to your fork** and create a pull request:
   - Use the PR template
   - Reference any related issues
   - Wait for CI checks to pass

## Development Guidelines

### Workflow Files

- Use descriptive step names
- Include comments explaining complex sections
- Provide examples for multiple languages
- Pin action versions to specific tags (not `@master`)
- Set minimal required permissions

### Documentation

- Keep README.md up to date
- Use clear, concise language
- Include examples where helpful
- Test all documented commands

### Code Style

For any sample code:
- Follow language-specific conventions
- Keep examples simple and clear
- Include security best practices
- Add comments for non-obvious logic

## Questions?

Feel free to open an issue with the `question` label if you need clarification on anything.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
