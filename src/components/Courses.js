import React, { useState, useEffect } from 'react';
import { coursesService } from '../services/dataService';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = () => {
    setCourses(coursesService.getAll());
  };

  const handleChange = (e) => {
    setFormData({ name: e.target.value });
    setError('');
    setSuccess('');
  };

  const validate = (name) => {
    if (!name || !name.trim()) {
      return 'Course name is required';
    }
    if (name.trim().length < 2) {
      return 'Course name must be at least 2 characters';
    }
    const existing = courses.find(
      c => c.name.toLowerCase() === name.trim().toLowerCase() && c.id !== editingId
    );
    if (existing) {
      return 'Course with this name already exists';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate(formData.name);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (editingId) {
        const updated = coursesService.update(editingId, formData.name);
        if (updated) {
          setSuccess('Course updated successfully!');
          setEditingId(null);
        } else {
          setError('Failed to update course');
        }
      } else {
        coursesService.create(formData.name);
        setSuccess('Course created successfully!');
      }
      setFormData({ name: '' });
      loadCourses();
      setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleEdit = (course) => {
    setFormData({ name: course.name });
    setEditingId(course.id);
    setError('');
    setSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setFormData({ name: '' });
    setEditingId(null);
    setError('');
    setSuccess('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course? This will also delete related course offerings.')) {
      try {
        coursesService.delete(id);
        setSuccess('Course deleted successfully!');
        loadCourses();
        if (editingId === id) {
          handleCancel();
        }
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to delete course');
      }
    }
  };

  return (
    <div className="courses-container">
      <h2>Courses Management</h2>
      
      <form onSubmit={handleSubmit} className="form-card">
        <h3>{editingId ? 'Update Course' : 'Create New Course'}</h3>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="form-group">
          <label htmlFor="courseName">Course Name</label>
          <input
            type="text"
            id="courseName"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Hindi, English, Urdu"
            required
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update' : 'Create'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="list-section">
        <h3>Existing Courses</h3>
        {courses.length === 0 ? (
          <p className="empty-message">No courses created yet. Create one above!</p>
        ) : (
          <div className="list-container">
            {courses.map(course => (
              <div key={course.id} className="list-item">
                <div className="item-content">
                  <span className="item-name">{course.name}</span>
                </div>
                <div className="item-actions">
                  <button
                    onClick={() => handleEdit(course)}
                    className="btn btn-sm btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(course.id)}
                    className="btn btn-sm btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;

