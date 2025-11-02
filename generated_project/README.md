# Simple Calculator Web App

## Overview

A lightweight, responsive web‑based calculator built with vanilla **HTML**, **CSS**, and **JavaScript**. It provides basic arithmetic operations, clear and backspace functionality, and a clean UI that works on both desktop and mobile browsers.

## Features

- **Basic arithmetic** – addition, subtraction, multiplication, division.
- **Clear (C) and backspace (←)** buttons for easy correction.
- **Responsive design** – adapts to different screen sizes.
- **Keyboard‑friendly** – buttons are focusable and have ARIA labels for accessibility.
- **Modular JavaScript** – logic is encapsulated in a `Calculator` class, making it easy to unit‑test or extend.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 |
| Styling | CSS3 (CSS Grid, CSS Variables) |
| Behaviour | Vanilla JavaScript (ES6 class) |
| Build / Runtime | No build tools – just open `index.html` in a browser |

## Setup

1. **Clone or download** the repository.
2. Open the `index.html` file in any modern web browser (Chrome, Firefox, Edge, Safari, etc.). No server or package manager is required.

```bash
# Example on a Unix‑like system
open index.html   # macOS
# or
xdg-open index.html   # Linux
# or simply double‑click the file in Explorer/Finder.
```

## Usage

| Button | Action |
|--------|--------|
| **C** (Clear) | Resets the calculator to its initial state. |
| **←** (Backspace) | Deletes the last character of the current input. |
| **Digits (0‑9)** | Appends the digit to the current number. |
| **. (Decimal)** | Inserts a decimal point (only one per number). |
| **÷, ×, −, +** (Operators) | Stores the selected operator and prepares for the next operand. |
| **= (Equals)** | Performs the calculation and displays the result. |

The display at the top shows the current input or the most recent result.

## Development

### Changing Styles

- Edit `style.css` to modify colors, fonts, spacing, or the overall theme. The file uses **CSS variables** (`--color-*`, `--font-size-*`, etc.) – change the values in the `:root` block for a quick visual overhaul.
- The layout relies on **CSS Grid**; you can adjust `grid-template-columns` or `grid-auto-rows` to change button sizing.

### Modifying Behaviour

- The calculator logic lives in `script.js` inside the `Calculator` class.
- To add new operations (e.g., `%` or `√`), extend the `calculate()` method and add corresponding buttons in `index.html` with appropriate `data-action` and `data-value` attributes.
- All button interactions are wired via a `forEach` loop that reads the `data-action` attribute, so adding a new button only requires updating the HTML and handling the new action in the switch statement.

### Testing

- The `Calculator` class is exposed on `window` (`window.Calculator`). You can open the browser console and instantiate it for quick tests:

```js
const c = new Calculator();
c.appendDigit('5');
c.setOperator('+');
c.appendDigit('3');
c.calculate(); // => "8"
```

You may also import the class in a test runner (e.g., Jest) by copying the file into a test environment.

## Folder Structure

```text
project-root/
├─ index.html      # Main HTML page – UI markup and button definitions
├─ style.css       # CSS styling, variables, and responsive layout
├─ script.js       # JavaScript logic – Calculator class & event handling
└─ README.md       # Documentation (this file)
```

- **`index.html`** – Contains the calculator layout, button elements with `data-action` attributes, and links to the CSS/JS files.
- **`style.css`** – Handles visual appearance, theming via CSS variables, and responsive adjustments.
- **`script.js`** – Implements the calculator functionality, attaches event listeners, and exposes the class for testing.
- **`README.md`** – Provides an overview, usage guide, development notes, and licensing information.

## License

This project is licensed under the **MIT License** – you are free to use, modify, and distribute it.
