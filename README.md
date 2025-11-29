# Tech Talks Event Schedule App

This project is a single-page web application designed to display the schedule for a one-day technical event. Attendees can view the full schedule, including talk timings, and filter talks by category to find content relevant to their interests.

## Features

*   **Dynamic Schedule Display:** Shows a detailed schedule for six 1-hour technical talks, including speakers, categories, and descriptions.
*   **Timed Breaks:** Incorporates 10-minute transition breaks between talks and a 1-hour lunch break.
*   **Category Filtering:** Users can filter the displayed talks by selecting one or more categories (e.g., "Web Development", "Machine Learning", "DevOps").
*   **Responsive Design:** Optimized for viewing on various devices, from desktops to mobile phones.
*   **API-driven Content:** Talk data is served via a simple REST API endpoint.

## Technologies Used

*   **Backend:**
    *   [Node.js](https://nodejs.org/): JavaScript runtime.
    *   [Express.js](https://expressjs.com/): Web application framework for Node.js.
*   **Frontend:**
    *   HTML5: Structure of the web page.
    *   CSS3: Styling and layout.
    *   Vanilla JavaScript: Client-side logic for dynamic content rendering and filtering.

## Event Schedule Overview

The event starts at 10:00 AM. Here's a quick look at the structure:

*   **10:00 - 11:00 AM:** Talk 1
*   **11:00 - 11:10 AM:** Transition Break
*   **11:10 - 12:10 PM:** Talk 2
*   **12:10 - 12:20 PM:** Transition Break
*   **12:20 - 01:20 PM:** Talk 3
*   **01:20 - 02:20 PM:** Lunch Break
*   **02:20 - 03:20 PM:** Talk 4
*   **03:20 - 03:30 PM:** Transition Break
*   **03:30 - 04:30 PM:** Talk 5
*   **04:30 - 04:40 PM:** Transition Break
*   **04:40 - 05:40 PM:** Talk 6

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

*   Node.js (LTS version recommended) installed on your machine.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/shaunchen8/gemini-test-event-talks-app.git
    cd gemini-test-event-talks-app
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the server:**
    ```bash
    node server.js
    ```
    The server will start on `http://localhost:3000`. You should see a message in your terminal: `Server running on http://localhost:3000`.

2.  **Access the website:**
    Open your web browser and navigate to `http://localhost:3000`.

## Usage

*   **View Schedule:** The main page displays the entire day's schedule.
*   **Filter Talks:** Use the category buttons at the top of the schedule to filter talks by their associated topics. Click "All" to view the complete schedule again.

## Project Structure

```
.
├── server.js               # Express.js server, serves static files and API
├── package.json            # Project metadata and dependencies
├── package-lock.json       # Exact dependency versions
├── .gitignore              # Specifies intentionally untracked files to ignore
├── README.md               # This file
├── data/
│   └── talks.json          # JSON data for all scheduled talks and breaks
└── public/
    ├── index.html          # Main HTML page structure
    ├── style.css           # CSS for styling the application
    └── script.js           # Frontend JavaScript for fetching data, rendering, and filtering
```
