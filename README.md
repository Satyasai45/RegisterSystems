# Student Registration System

A simple student registration system built with React. This application allows you to manage course types, courses, course offerings, and student registrations.

## Features

### Course Types Management
- Create new course types (e.g., Individual, Group, Special)
- List existing course types
- Update course type names
- Delete course types

### Courses Management
- Create new courses (e.g., Hindi, English, Urdu)
- List existing courses
- Update course names
- Delete courses

### Course Offerings Management
- Create new course offerings by associating a course with a course type
- List all available course offerings
- Update the association between a course and course type
- Delete course offerings

### Student Registrations
- Register students for available course offerings
- List all registered students for a specific course offering
- Filter course offerings based on selected course type

## Technical Requirements

- **Frontend:** React 18.2.0
- **State Management:** React Hooks (useState, useEffect)
- **Data Persistence:** localStorage
- **Styling:** CSS3 with responsive design
- **Validation:** Client-side form validation and error handling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RegisterSystem
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
RegisterSystem/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CourseTypes.js
│   │   ├── CourseTypes.css
│   │   ├── Courses.js
│   │   ├── Courses.css
│   │   ├── CourseOfferings.js
│   │   ├── CourseOfferings.css
│   │   ├── StudentRegistrations.js
│   │   └── StudentRegistrations.css
│   ├── services/
│   │   └── dataService.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Usage

1. **Create Course Types:** Navigate to "Course Types" tab and create course types like "Individual", "Group", or "Special".

2. **Create Courses:** Navigate to "Courses" tab and create courses like "Hindi", "English", or "Urdu".

3. **Create Course Offerings:** Navigate to "Course Offerings" tab and associate courses with course types (e.g., "Individual - English").

4. **Register Students:** Navigate to "Student Registrations" tab, filter by course type (optional), select a course offering, and register students.

## Features

- ✅ Responsive design that works on desktop, tablet, and mobile devices
- ✅ Form validation with error messages
- ✅ Success messages for user feedback
- ✅ Confirmation dialogs for delete operations
- ✅ Filter functionality for course offerings by course type
- ✅ Clean and intuitive user interface

## Data Persistence

All data is stored in the browser's localStorage, so:
- Data persists across page refreshes
- Data is specific to each browser/device
- To clear all data, clear your browser's localStorage

## Deployment

### Using Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Using Netlify

1. Build the project: `npm run build`
2. Drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

### Using GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/RegisterSystem",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
3. Deploy: `npm run deploy`

## License

This project is open source and available for educational purposes.

