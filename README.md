# Chrome Productivity Tracker Extension

**COMPANY : CODTECH IT SOLUTIONS PRIVATE LIMITED**

**NAME : RUDRA DHANBAHADUR GURUNG**

**INTERN ID : CTIS2099**

**DOMAIN : MERN STACK WEB DEVELOPMENT**

**DURATION : 4 WEEKS**

**MENTOR : NEELA SANTOSH**

---

# About the Project

The Chrome Productivity Tracker Extension is a browser-based productivity monitoring tool developed to help users understand and improve their browsing habits. The extension tracks the time spent on different websites, records usage statistics, and presents the data through an intuitive interface.

The project is designed to enhance productivity by identifying time-consuming websites and providing insights into browsing behavior. The extension leverages Chrome Extension APIs to monitor active tabs and store usage data locally. Future enhancements include analytics dashboards, website blocking, user authentication, and cloud-based data storage using the MERN stack.

This project demonstrates practical implementation of browser extension development, JavaScript event handling, local data storage, and user interface design.

---

# Features

- Track time spent on websites
- Monitor active browser tabs
- Store browsing statistics locally
- Display website usage in a popup interface
- Real-time tracking of browsing activity
- User-friendly and lightweight extension
- Clear usage data functionality
- Responsive popup interface
- Future-ready architecture for MERN integration

---

# Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript
- Chrome Extension APIs

## Browser APIs

- Chrome Tabs API
- Chrome Storage API
- Chrome Extensions Manifest V3

## Future Backend Integration

- Node.js
- Express.js
- MongoDB
- React.js

---

# Architecture

The application follows an event-driven browser extension architecture:

### Background Service Worker

Monitors active tabs and tracks website usage duration.

### Chrome Storage

Stores website usage statistics locally within the browser.

### Popup Interface

Displays tracked website usage data to the user.

### Browser Events

Detects tab switches and calculates time spent on websites.

---

# Workflow

1. User visits a website.
2. Extension detects the active tab.
3. Timer starts automatically.
4. User switches to another tab.
5. Time spent on the previous website is calculated.
6. Data is stored in Chrome Local Storage.
7. Popup retrieves and displays usage statistics.

---

# Security Implementation

- Uses Chrome's secure local storage mechanism.
- No sensitive user data is transmitted externally.
- User browsing statistics remain stored locally.
- Manifest V3 security standards implemented.
- Restricted permissions to necessary browser APIs only.

---

# Project Structure

```text
chrome-productivity-tracker/

├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── popup.css
├── icons/
└── README.md
```

---

# Run Locally

### Clone Repository

```bash
git clone https://github.com/your-username/chrome-productivity-tracker.git
```

### Open Chrome Extensions

```text
chrome://extensions
```

### Enable Developer Mode

Turn on Developer Mode from the top-right corner.

### Load Extension

1. Click "Load unpacked".
2. Select the project folder.
3. The extension will be installed successfully.

### Test Extension

1. Visit different websites.
2. Switch between tabs.
3. Click the extension icon.
4. View tracked website usage statistics.

---

# Future Enhancements

- React Dashboard
- User Authentication (JWT)
- MongoDB Database Integration
- Website Blocking Feature
- Productivity Scoring System
- Weekly and Monthly Reports
- Focus Mode
- Data Visualization using Charts
- Cloud Synchronization

---

# Output

The extension successfully tracks time spent on websites and displays usage statistics through a popup interface. Users can monitor browsing habits, identify productivity patterns, and gain insights into their online activities. The project serves as a strong foundation for future full-stack MERN development and advanced productivity analytics.

<img width="1918" height="1037" alt="Image" src="https://github.com/user-attachments/assets/1ada5bfa-333a-40e4-8eb6-17d38c3d3981" />
