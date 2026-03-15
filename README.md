# SecurePass | A Modern Password Generator

A lightweight and secure random password generator featuring a modern glassmorphism design. Built with vanilla HTML, CSS, and JavaScript using the Web Crypto API for maximum security.

![App Screenshot](./logo.png)

## What's cool about this?

- **Actually Secure**: Unlike many basic JS generators that use `Math.random()`, I've implemented the **Web Crypto API** (`crypto.getRandomValues`). This means the passwords are cryptographically secure and basically impossible to predict.
- **Glassmorphism Design**: I went for a frosted-glass look with some nice background blurs and gradients. It feels way more "premium" than a standard white-box app.
- **Customizable**: You can drag the slider for length (6 to 32 chars) and toggle exactly what you want (symbols, numbers, etc.).
- **Copy & Go**: Added a quick clipboard button with a little toast notification so you know it worked.

## Tech I used

- **Vanilla JS**: No heavy frameworks here, just pure, fast JavaScript.
- **Modern CSS**: Lots of Flexbox, CSS Variables, and `backdrop-filter` for that glass effect.
- **Google Fonts**: Specifically 'Montserrat' for a clean, modern look.

## How to use it

You don't need to install anything. Just download the files and open `index.html` in your browser. 

## License

Feel free to use this for whatever.
