# Technical Report - Girona Tourism Web Page

## 1. Page Structure (Wireframe)

The website is a single-page application with the following structure:

- **Header**: Fixed navigation bar at the top with logo "Girona Tourism" and links to Home, Activities, and Gallery sections.

- **Hero Section**: Main banner area containing:
  - Title "Discover Girona" with subtitle
  - Promotional video that autoplays in a loop
  - Audio player with guided tour narration

- **Activities Section**: Grid layout displaying 6 tourist activities. Each activity card shows an image, name, description, price, and duration. Users can click on cards to select/deselect activities.

- **Cart Sidebar**: Fixed sidebar on the right side (desktop) showing selected activities, total price, and options to remove items or clear all.

- **Gallery Section**: Displays one edited image with hover effects and a note explaining the editing process.

- **Footer**: Contact information and social media links at the bottom.

On mobile devices, the cart moves to the bottom of the page instead of being a fixed sidebar.

## 2. Implemented Features and Multimedia Elements

### Features

The website includes an activity selection system where users can click on activity cards to add them to their itinerary. The cart component shows all selected activities with thumbnails, calculates the total price automatically (handling "Free" activities), and allows users to remove individual items or clear everything at once.

Navigation uses smooth scrolling between sections via anchor links in the header.

### Multimedia Elements

**Video**: The file `gironatour.mp4` is embedded in the Hero section. It autoplays, loops continuously, and is muted to comply with browser autoplay policies.

**Audio**: The file `girona-audio.mp3` contains a guided tour narration (over 30 seconds) that introduces visitors to Girona. It includes a native audio player with standard browser controls for play/pause and volume.

**Edited Image**: The file `edited.jpg` is displayed in the Gallery section. This image has been edited with:
- Noise filter
- Saturation adjustment
- Brief text overlay

**Activity Images**: Six images are used for the activity cards: cathedral.jpg, onyar.jpg, cinema_museum.jpg, walls.jpg, temps_flors.jpg, and gastronomy.jpg.

## 3. Development Process

I started by creating a new React project using Create React App, which gave me a good starting point with all the necessary configuration already set up. Then I organized the code into reusable components: Header, Hero, Activities, Cart, Gallery, and Footer. This made the code easier to maintain and understand.

First, I created the basic structure with the Header component, which includes the navigation links. I made it sticky so it stays at the top when scrolling. Then I built the Hero section where I integrated the video and audio. For the video, I had to make sure it autoplays and loops, but browsers require videos to be muted for autoplay to work, so I set that attribute. The audio player was simpler - I just used the standard HTML5 audio tag with controls so users can play and pause it.

For the activity selection functionality, I used React's useState hook to manage which activities are selected. The state is stored as an array of activity IDs. When a user clicks on an activity card, the `handleToggleActivity` function checks if that activity ID is already in the array. If it is, it removes it (deselects), and if it's not, it adds it (selects). This creates a toggle effect.

The Activities component receives the activities array as props and maps through it to create the activity cards. Each card shows an image, name, description, price, and duration. I added a visual indicator - when an activity is selected, the card gets a colored border and shows a "Selected" badge on the image.

The Cart component was more complex. It filters the activities array to show only the selected items. For the price calculation, I had to parse the price strings (like "15.00€") and convert them to numbers. The tricky part was handling "Free" activities - I had to check if the price equals "Free" and skip it in the calculation. I also had to handle the case where the price might have commas or different formats, so I used replace() to clean the string before parsing.

I styled everything with CSS, using Flexbox and Grid for layouts. For the activities grid, I used CSS Grid with `repeat(auto-fit, minmax(300px, 1fr))` so it automatically adjusts the number of columns based on screen size. The cart is positioned as fixed on desktop, but I added a media query so it becomes relative on smaller screens and moves to the bottom.

For multimedia, I placed all files in the `public/media/` folder. This is important because files in the public folder can be referenced directly with paths starting with `/media/`. I used standard HTML5 video and audio tags, which work well across different browsers.

The most challenging part was getting the cart to work properly with the price calculation, especially handling the "Free" activities and making sure the total updates correctly when items are added or removed. I also had to make sure the cart looks good on mobile devices, so I adjusted the CSS to stack the items vertically and made the remove buttons easy to tap.

For the Gallery section, I initially planned to show three images, but I ended up using just one edited image. I made it display at full size with `height: auto` and `object-fit: contain` so the entire image is visible without cropping.

The development process involved a lot of testing - I had to check that everything works on different screen sizes, that the multimedia files load correctly, and that the state management works as expected when selecting and deselecting activities.

## 4. Instructions to Run the Website Locally

1. Make sure you have Node.js installed (version 14 or higher).

2. Open a terminal and navigate to the project folder:
   ```
   cd tourism-girona
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Make sure all multimedia files are in the `public/media/` folder:
   - gironatour.mp4
   - girona-audio.mp3
   - edited.jpg
   - cathedral.jpg
   - onyar.jpg
   - cinema_museum.jpg
   - walls.jpg
   - temps_flors.jpg
   - gastronomy.jpg

5. Start the development server:
   ```
   npm start
   ```

6. The website will open automatically in your browser at http://localhost:3000

If you want to build the project for production, run `npm run build`. This creates an optimized version in the `build` folder.
