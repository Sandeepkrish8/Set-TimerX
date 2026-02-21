// Timer Application - Main JavaScript File

// Timer storage - each timer object will contain interval ID and remaining time
let timers = [];
let timerIdCounter = 0;

// DOM Elements
const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const startTimerBtn = document.getElementById('start-timer-btn');
const errorMessage = document.getElementById('error-message');
const timersContainer = document.getElementById('timers-container');
const timerAlert = document.getElementById('timer-alert');

// Event Listeners
startTimerBtn.addEventListener('click', handleStartTimer);

// Allow Enter key to start timer
[hoursInput, minutesInput, secondsInput].forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleStartTimer();
        }
    });
});

/**
 * Validates user input and starts a new timer
 */
function handleStartTimer() {
    // Get input values
    const hours = parseInt(hoursInput.value) || 0;
    const minutes = parseInt(minutesInput.value) || 0;
    const seconds = parseInt(secondsInput.value) || 0;

    // Validate input
    if (!validateInput(hours, minutes, seconds)) {
        return;
    }

    // Calculate total seconds
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;

    // Create and start new timer
    createTimer(totalSeconds);

    // Reset input fields
    resetInputFields();
}

/**
 * Validates the time input
 * @param {number} hours - Hours input
 * @param {number} minutes - Minutes input
 * @param {number} seconds - Seconds input
 * @returns {boolean} - True if input is valid
 */
function validateInput(hours, minutes, seconds) {
    // Clear previous error message
    errorMessage.textContent = '';

    // Check if all values are zero
    if (hours === 0 && minutes === 0 && seconds === 0) {
        showError('Please enter a valid time greater than 0');
        return false;
    }

    // Check for negative values
    if (hours < 0 || minutes < 0 || seconds < 0) {
        showError('Time values cannot be negative');
        return false;
    }

    // Check for valid ranges
    if (hours > 23) {
        showError('Hours must be between 0 and 23');
        return false;
    }

    if (minutes > 59) {
        showError('Minutes must be between 0 and 59');
        return false;
    }

    if (seconds > 59) {
        showError('Seconds must be between 0 and 59');
        return false;
    }

    return true;
}

/**
 * Displays error message to user
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    setTimeout(() => {
        errorMessage.textContent = '';
    }, 3000);
}

/**
 * Resets the input fields to default values
 */
function resetInputFields() {
    hoursInput.value = '0';
    minutesInput.value = '0';
    secondsInput.value = '0';
}

/**
 * Creates a new timer and adds it to the display
 * @param {number} totalSeconds - Total seconds for the timer
 */
function createTimer(totalSeconds) {
    // Generate unique timer ID
    const timerId = timerIdCounter++;

    // Create timer object
    const timer = {
        id: timerId,
        totalSeconds: totalSeconds,
        remainingSeconds: totalSeconds,
        intervalId: null
    };

    // Add timer to array
    timers.push(timer);

    // Create timer UI element
    createTimerElement(timer);

    // Start the countdown
    startCountdown(timer);
}

/**
 * Creates the HTML element for a timer
 * @param {Object} timer - Timer object
 */
function createTimerElement(timer) {
    // Remove empty state if it exists
    const emptyState = timersContainer.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }

    // Create timer card
    const timerCard = document.createElement('div');
    timerCard.className = 'timer-card';
    timerCard.setAttribute('data-timer-id', timer.id);

    // Create timer display
    const timerDisplay = document.createElement('div');
    timerDisplay.className = 'timer-display';
    timerDisplay.textContent = formatTime(timer.remainingSeconds);

    // Create stop button
    const stopBtn = document.createElement('button');
    stopBtn.className = 'stop-btn';
    stopBtn.textContent = 'Stop Timer';
    stopBtn.setAttribute('data-timer-id', timer.id);
    stopBtn.addEventListener('click', () => stopTimer(timer.id));

    // Append elements
    timerCard.appendChild(timerDisplay);
    timerCard.appendChild(stopBtn);
    timersContainer.appendChild(timerCard);
}

/**
 * Starts the countdown for a timer
 * @param {Object} timer - Timer object
 */
function startCountdown(timer) {
    // Update every second
    timer.intervalId = setInterval(() => {
        timer.remainingSeconds--;

        // Update display
        updateTimerDisplay(timer);

        // Check if timer has ended
        if (timer.remainingSeconds <= 0) {
            handleTimerEnd(timer);
        }
    }, 1000);
}

/**
 * Updates the timer display in the UI
 * @param {Object} timer - Timer object
 */
function updateTimerDisplay(timer) {
    const timerCard = document.querySelector(`[data-timer-id="${timer.id}"]`);
    if (timerCard && !timerCard.classList.contains('ended')) {
        const timerDisplay = timerCard.querySelector('.timer-display');
        timerDisplay.textContent = formatTime(timer.remainingSeconds);
    }
}

/**
 * Formats seconds into HH:MM:SS format
 * @param {number} totalSeconds - Total seconds to format
 * @returns {string} - Formatted time string
 */
function formatTime(totalSeconds) {
    // Ensure non-negative
    totalSeconds = Math.max(0, totalSeconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
}

/**
 * Pads a number with leading zero if needed
 * @param {number} num - Number to pad
 * @returns {string} - Padded string
 */
function padZero(num) {
    return num.toString().padStart(2, '0');
}

/**
 * Handles timer ending
 * @param {Object} timer - Timer object
 */
function handleTimerEnd(timer) {
    // Clear interval
    clearInterval(timer.intervalId);

    // Play audio alert
    playAlert();

    // Update UI to show timer ended state
    updateTimerEndedDisplay(timer);
}

/**
 * Plays the alert sound
 */
function playAlert() {
    timerAlert.currentTime = 0;
    timerAlert.play().catch(error => {
        console.log('Audio playback failed:', error);
    });
}

/**
 * Updates the timer card to show ended state
 * @param {Object} timer - Timer object
 */
function updateTimerEndedDisplay(timer) {
    const timerCard = document.querySelector(`[data-timer-id="${timer.id}"]`);
    if (!timerCard) return;

    // Add ended class for styling
    timerCard.classList.add('ended');

    // Clear existing content
    timerCard.innerHTML = '';

    // Create ended message
    const endedMessage = document.createElement('div');
    endedMessage.className = 'timer-ended-message';
    endedMessage.textContent = 'Timer Is Up !';

    // Create timer display showing 00:00:00
    const timerDisplay = document.createElement('div');
    timerDisplay.className = 'timer-display';
    timerDisplay.textContent = '00:00:00';

    // Create dismiss button
    const dismissBtn = document.createElement('button');
    dismissBtn.className = 'dismiss-btn';
    dismissBtn.textContent = 'Dismiss';
    dismissBtn.addEventListener('click', () => removeTimer(timer.id));

    // Append elements
    timerCard.appendChild(endedMessage);
    timerCard.appendChild(timerDisplay);
    timerCard.appendChild(dismissBtn);
}

/**
 * Stops a timer before it ends
 * @param {number} timerId - ID of timer to stop
 */
function stopTimer(timerId) {
    // Find timer in array
    const timerIndex = timers.findIndex(t => t.id === timerId);
    if (timerIndex === -1) return;

    const timer = timers[timerIndex];

    // Clear interval
    if (timer.intervalId) {
        clearInterval(timer.intervalId);
    }

    // Remove from array
    timers.splice(timerIndex, 1);

    // Remove from UI
    removeTimerElement(timerId);
}

/**
 * Removes a timer (used for dismissed ended timers)
 * @param {number} timerId - ID of timer to remove
 */
function removeTimer(timerId) {
    // Remove from timers array
    const timerIndex = timers.findIndex(t => t.id === timerId);
    if (timerIndex !== -1) {
        timers.splice(timerIndex, 1);
    }

    // Remove from UI
    removeTimerElement(timerId);
}

/**
 * Removes the timer element from the DOM
 * @param {number} timerId - ID of timer to remove
 */
function removeTimerElement(timerId) {
    const timerCard = document.querySelector(`[data-timer-id="${timerId}"]`);
    if (timerCard) {
        // Add fade out animation
        timerCard.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            timerCard.remove();
            
            // Show empty state if no timers left
            if (timersContainer.children.length === 0) {
                showEmptyState();
            }
        }, 300);
    }
}

/**
 * Shows empty state message when no timers are active
 */
function showEmptyState() {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'No active timers. Start one above!';
    timersContainer.appendChild(emptyState);
}

// Add fade out animation to CSS (dynamically)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
`;
document.head.appendChild(style);

// Initialize with empty state
showEmptyState();
