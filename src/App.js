import React, { useState } from 'react';
import CourseTypes from './components/CourseTypes';
import Courses from './components/Courses';
import CourseOfferings from './components/CourseOfferings';
import StudentRegistrations from './components/StudentRegistrations';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('courseTypes');

  const tabs = [
    { id: 'courseTypes', label: 'Course Types', component: CourseTypes },
    { id: 'courses', label: 'Courses', component: Courses },
    { id: 'courseOfferings', label: 'Course Offerings', component: CourseOfferings },
    { id: 'registrations', label: 'Student Registrations', component: StudentRegistrations }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || CourseTypes;

  return (
    <div className="App">
      <header className="app-header">
        <h1>Student Registration System</h1>
        <p className="subtitle">Manage courses, offerings, and student registrations</p>
      </header>

      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        <ActiveComponent />
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Student Registration System. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;

