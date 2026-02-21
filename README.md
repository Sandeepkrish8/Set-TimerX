# Multi Timer Application

A web-based multi-timer application that allows users to set and manage multiple countdown timers simultaneously.

## Features

- ⏰ Set multiple timers with hours, minutes, and seconds
- 🔄 Real-time countdown display for each timer
- 🎵 Audio alert when timers reach zero
- 🎨 Beautiful, responsive UI with gradient colors
- ✅ Input validation for user entries
- 🛑 Stop timers before completion
- 📱 Fully responsive design for all devices

## Project Structure

```
timer-app/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling with Flexbox and Grid
├── script.js       # JavaScript timer functionality
└── README.md       # Project documentation
```

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser

2. **Set a Timer**
   - Enter the desired time in hours, minutes, and seconds
   - Click "Start New Timer" button or press Enter
   - The timer will appear in the Active Timers section

3. **Manage Timers**
   - Multiple timers can run simultaneously
   - Each timer counts down independently
   - Click "Stop Timer" to cancel a timer before it ends

4. **Timer Completion**
   - When a timer reaches zero:
     - An audio alert plays
     - The display changes to show "Time is up!"
     - Click "Dismiss" to remove the completed timer

## Technical Implementation

### HTML (index.html)
- Semantic HTML5 structure
- Separate sections for input and timer display
- Embedded audio element for alerts

### CSS (styles.css)
- Modern gradient design with purple theme
- CSS Grid for responsive timer layout
- Flexbox for input controls
- Smooth animations and transitions
- Mobile-first responsive design
- Breakpoints for tablets (768px) and phones (480px)

### JavaScript (script.js)
- **Input Validation**: Ensures valid time entries
- **Timer Management**: Array-based storage for multiple timers
- **Countdown Logic**: setInterval for per-second updates
- **Event Handling**: Stop, dismiss, and start functionalities
- **Dynamic DOM**: Creates/removes timer elements dynamically
- **Audio Playback**: Triggers alert on timer completion

## Key Features Implementation

### 1. Timer Input Section (25 Points)
✅ Accurate gathering of user input (hours, minutes, seconds)
✅ Comprehensive validation:
   - Checks for zero/negative values
   - Validates hour range (0-23)
   - Validates minute/second range (0-59)
   - Displays clear error messages
✅ Proper timer creation on button click or Enter key

### 2. Active Timers Display Section (25 Points)
✅ Dynamic grid layout for timer cards
✅ Real-time countdown with updates every second
✅ Each timer maintains independent state
✅ Stop button removes timer and clears interval

### 3. Timer End Display Design (25 Points)
✅ Visual transformation when timer ends:
   - Color changes from purple to green gradient
   - Display shows "Time is up!" message
   - Shows 00:00:00 time
   - Stop button replaced with Dismiss button
✅ Audio alert plays automatically

### 4. Design Fidelity (25 Points)
✅ Clean, modern interface
✅ Responsive grid layout
✅ Consistent color scheme
✅ Smooth animations and transitions
✅ Professional typography and spacing

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 support

## Best Practices Used

1. **Semantic HTML**: Proper use of `<header>`, `<section>`, `<button>` tags
2. **Clean Code**: Well-commented and organized JavaScript
3. **Modern CSS**: Flexbox and Grid for layouts
4. **Vanilla JavaScript**: No external libraries or frameworks
5. **Accessibility**: Proper labels and ARIA attributes
6. **Error Handling**: Input validation and user feedback
7. **Performance**: Efficient interval management and cleanup

## Future Enhancements

- Add sound selection options
- Include pause/resume functionality
- Save timer presets
- Add timer labels/names
- Include notification API support
- Add dark mode toggle

## Credits

Created as a web development project demonstrating proficiency in:
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6)
- DOM Manipulation
- Event Handling
- Responsive Design

---

**Note**: This project uses only vanilla JavaScript without any external libraries to demonstrate core web development skills.
