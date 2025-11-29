document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const categoryFiltersContainer = document.getElementById('category-filters');
    let allTalks = []; // Store all talks fetched from the API

    // Function to format time for display
    function formatTime(timeString) {
        // Assuming timeString is in "HH:MM AM/PM" format
        return timeString;
    }

    // Function to render the schedule based on provided talks
    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = ''; // Clear existing schedule

        talksToRender.forEach(item => {
            let cardHtml = '';
            if (item.type === 'break') {
                cardHtml = `
                    <div class="break-card">
                        <div class="time">${formatTime(item.startTime)} - ${formatTime(item.endTime)}</div>
                        <h3>${item.title}</h3>
                    </div>
                `;
            } else {
                const speakersHtml = item.speakers.map(speaker => `<span>${speaker}</span>`).join(', ');
                const categoriesHtml = item.categories.map(category => `<span class="category-tag">${category}</span>`).join('');

                cardHtml = `
                    <div class="talk-card">
                        <div class="time">${formatTime(item.startTime)} - ${formatTime(item.endTime)}</div>
                        <h3>${item.title}</h3>
                        <p class="speakers">Speaker(s): ${speakersHtml}</p>
                        <div class="categories">${categoriesHtml}</div>
                        <p class="description">${item.description}</p>
                    </div>
                `;
            }
            scheduleContainer.innerHTML += cardHtml;
        });
    }

    // Function to render category filter buttons
    function renderCategoryFilters(categories) {
        // Clear existing filter buttons except for 'All'
        categoryFiltersContainer.querySelectorAll('.filter-button:not([data-category="all"])').forEach(button => button.remove());

        categories.forEach(category => {
            const button = document.createElement('button');
            button.classList.add('filter-button');
            button.setAttribute('data-category', category);
            button.textContent = category;
            categoryFiltersContainer.appendChild(button);
        });
    }

    // Event listener for category filter buttons
    categoryFiltersContainer.addEventListener('click', (event) => {
        const target = event.target;
        if (target.classList.contains('filter-button')) {
            // Remove active class from all buttons
            categoryFiltersContainer.querySelectorAll('.filter-button').forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            target.classList.add('active');

            const selectedCategory = target.getAttribute('data-category');
            if (selectedCategory === 'all') {
                renderSchedule(allTalks); // Show all talks
            } else {
                const filteredTalks = allTalks.filter(talk =>
                    talk.type !== 'break' && talk.categories && talk.categories.includes(selectedCategory)
                );
                renderSchedule(filteredTalks);
            }
        }
    });

    // Fetch schedule data from the backend
    fetch('/api/schedule')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            allTalks = data; // Store all fetched talks
            renderSchedule(allTalks); // Initial render of all talks

            // Extract unique categories for filter buttons
            const allCategories = new Set();
            allTalks.forEach(talk => {
                if (talk.type !== 'break' && talk.categories) {
                    talk.categories.forEach(category => allCategories.add(category));
                }
            });
            renderCategoryFilters(Array.from(allCategories).sort());

            // Set 'All' button as active initially
            categoryFiltersContainer.querySelector('.filter-button[data-category="all"]').classList.add('active');
        })
        .catch(error => {
            console.error('Error fetching schedule:', error);
            scheduleContainer.innerHTML = `<p style="color: red;">Failed to load schedule. Please try again later.</p>`;
        });
});
