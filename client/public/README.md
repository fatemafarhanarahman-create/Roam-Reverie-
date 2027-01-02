# Roam & Reverie 🌍

### Explore beyond the ordinary.

Roam & Reverie is a travel exploration website that helps users discover beautiful destinations around the world. Users can explore selected destinations, search for places online, view destination details, save their favourite places, and manage destinations through an Admin Panel.

## Features

- **Explore Destinations:** Discover selected destinations from around the world.
- **Search Destinations:** Search for destinations using an online API.
- **Explore by Category:** Filter destinations based on interests such as mountains, beaches, historic places, and nature.
- **View Details:** See additional information and images about destinations.
- **Surprise Me:** Discover a random destination.
- **Favourites:** Add destinations to favourites and remove them whenever needed.
- **Admin Panel:** Add, view, update, and delete destinations using CRUD operations.
- **Responsive Design:** Browse the website on different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Fetch API
- Async/Await
- Local Storage
- Node.js
- Express.js
- REST API

## APIs Used

1. **Open-Meteo Geocoding API** – Used to search for destinations and retrieve location information.
2. **Wikipedia API** – Used to retrieve destination descriptions and images.
3. **Custom Express REST API** – Used to manage destinations through GET, POST, PUT, and DELETE requests.

## Project Structure

```text
Roam & Reverie/
├── client/
│   └── public/
│       ├── css/
│       │   └── style.css
│       ├── js/
│       │   ├── main.js
│       │   ├── api.js
│       │   └── admin.js
│       ├── images/
│       ├── index.html
│       ├── explore.html
│       ├── details.html
│       └── admin.html
├── server/
│   ├── routes/
│   │   └── destinationRoutes.js
│   ├── controllers/
│   │   └── destinationController.js
│   └── server.js
├── package.json
└── README.md
```

## How to Run

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal in the project root directory.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the Express server using the appropriate start command configured in `package.json` (for example, `npm start`).
6. Open `http://localhost:3000` in your browser.
7. Explore the website!

## Project Information

**Project Name:** Roam & Reverie  
**Project Type:** Web Development Course Project  
**Purpose:** To create an interactive travel exploration website using frontend and backend technologies.