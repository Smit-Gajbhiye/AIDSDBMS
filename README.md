# DBMS Laboratory Manual Website

A modern, responsive DBMS Laboratory Manual website built with vanilla HTML, CSS, and JavaScript. Features a clean sidebar navigation, dark/light mode toggle, and comprehensive database experiment documentation with SQL and MongoDB code examples.

## Features

✨ **Modern UI Design**
- Clean, professional interface with dark blue sidebar
- Responsive design for desktop, tablet, and mobile
- Smooth animations and transitions
- Light and dark mode support

🎯 **Core Features**
- 9 comprehensive database experiments
- Syntax-highlighted code blocks (SQL and MongoDB)
- Copy-to-clipboard functionality for code
- Search/filter experiments
- Mobile-friendly hamburger menu
- Scroll-to-top button
- Persistent theme preference

📚 **Experiments Included**
1. Database Creation and Relationships
2. Views and Indexing
3. SQL Queries with Filters and Sorting
4. Multi Table Joins
5. PL/SQL Procedures and Functions
6. Triggers and Cursors
7. MongoDB CRUD Operations
8. MongoDB Aggregation and Indexing
9. Social Media Data Processing using NoSQL

## Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # Interactivity and event handling
├── data.js             # Experiment data (SQL/MongoDB code)
└── README.md           # This file
```

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tool required

### Installation

1. **Clone or Download**
```bash
git clone <repository-url>
cd dbms-lab-manual
```

2. **Open in Browser**
Simply open `index.html` in your web browser:
- Double-click the file, or
- Use Live Server extension in VS Code, or
- Open with your preferred browser

### Using Live Server (Recommended)

If using VS Code:
1. Install "Live Server" extension
2. Right-click on `index.html` → "Open with Live Server"
3. Browser will open at `http://localhost:5500`

## How to Use

### Navigation
- **Sidebar**: Click any experiment to view its content
- **Search**: Type in the search bar to filter experiments
- **Home**: Click "Home" or the logo to return to main page
- **Back Button**: Click "Back to Home" on any experiment page

### Code Blocks
- **Copy Code**: Click the "Copy" button on any code block
- **Syntax Highlighting**: Code is automatically highlighted for readability

### Theme Toggle
- Click the sun/moon icon in the top-right to toggle dark mode
- Theme preference is saved in browser localStorage

### Mobile Features
- Hamburger menu collapses navigation on small screens
- All content is fully responsive
- Touch-friendly buttons and spacing

## Customization

### Adding New Experiments

Edit `data.js` and add a new experiment object:

```javascript
exp10: {
    title: "Your Experiment Title",
    problemStatement: "Problem description",
    objective: "Learning objectives",
    sql: `-- Your SQL code
    SELECT * FROM table;`,
    viva: `<div class="viva-item">
        <strong>Q1: Your Question?</strong>
        <p>Your answer...</p>
    </div>`,
}
```

Then add a navigation item in `index.html`:
```html
<a href="#" data-id="exp10" class="nav-item">Experiment 10</a>
```

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-blue: #1e3a8a;      /* Sidebar color */
    --accent-blue: #3b82f6;       /* Accent color */
    --light-gray: #f3f4f6;        /* Background */
    --text-dark: #1f2937;         /* Text color */
}
```

### Mobile Breakpoints

The site is responsive at:
- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Media Queries, CSS Variables
- **JavaScript (Vanilla)**: No frameworks, pure JS
- **Highlight.js**: Code syntax highlighting (CDN)
- **Font**: System fonts for optimal performance

## Features Explained

### Dark Mode
- Automatic theme toggle
- Saved preference in localStorage
- CSS variables for easy theme switching

### Search Functionality
- Real-time filtering
- Case-insensitive search
- Updates sidebar dynamically

### Copy to Clipboard
- Easy code copying with visual feedback
- "Copied!" message appears for 2 seconds
- Works in all modern browsers

### Responsive Design
- Mobile-first approach
- Hamburger menu on tablets/mobile
- Touch-friendly interactions
- Optimized scaling for all screen sizes

### Code Highlighting
- Automatic syntax highlighting with Highlight.js
- Supports SQL and JavaScript
- Dark theme for code blocks

## Performance Optimization

- Minimal dependencies (only Highlight.js from CDN)
- No build tools required
- Optimized CSS with variables
- Efficient JavaScript event handling
- Lazy loading for large code blocks

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast for readability
- Responsive text sizing

## Troubleshooting

### Code highlighting not working
- Check internet connection (Highlight.js loaded from CDN)
- Refresh the page
- Check browser console for errors

### Dark mode not persisting
- Check if localStorage is enabled
- Clear browser cache and reload

### Sidebar not responding
- Ensure JavaScript is enabled
- Clear browser cache
- Try a different browser

### Copy button not working
- Ensure HTTPS or localhost (clipboard API restriction)
- Use modern browser version
- Check developer console for errors

## Future Enhancements

- Database connection simulator
- Code execution environment
- Quiz/Assessment section
- Comments and discussions
- Export to PDF
- Multiple language support

## License

This project is open source and available for educational purposes.

## Author

Created for DBMS Laboratory Manual - Educational Resource

## Support

For issues or suggestions:
1. Check the troubleshooting section
2. Review code comments in source files
3. Test in a different browser

---

**Happy Learning! 🚀**

Start exploring database concepts with this interactive laboratory manual.
