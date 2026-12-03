# Contributing to Pather Sathi Landing Page

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. If not, create an issue with:
   - Clear title describing the bug
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots/videos if applicable
   - Your environment details

### Suggesting Enhancements

1. Use the GitHub Issues to suggest new features
2. Clearly describe the feature and why it would be valuable
3. Provide examples of how it would work

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Follow the existing code style
4. Test your changes thoroughly
5. Commit with clear messages
6. Push to your branch
7. Create a Pull Request with:
   - Clear description of changes
   - Link to any related issues
   - Screenshots if UI changes

## Development Guidelines

### Code Style

- Use ES6+ features
- Follow existing naming conventions
- Keep functions small and focused
- Add comments for complex logic

### Component Structure

```jsx
import React from 'react'
import './ComponentName.css'

function ComponentName() {
  // Component logic here
  
  return (
    <section className="component-name">
      {/* JSX content */}
    </section>
  )
}

export default ComponentName
```

### CSS Conventions

- Use CSS variables for colors and spacing
- Follow mobile-first approach with media queries
- Use meaningful class names
- Keep specificity low

## Testing

Before submitting a PR:
1. Test on mobile, tablet, and desktop
2. Check all links work correctly
3. Verify responsive design
4. Test cross-browser compatibility

## Questions?

Feel free to open an issue or start a discussion!
