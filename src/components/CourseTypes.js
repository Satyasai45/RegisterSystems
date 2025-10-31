import React, { useState, useEffect } from 'react';
import { courseTypesService } from '../services/dataService';
import './CourseTypes.css';

const CourseTypes = () => {
  const [courseTypes, setCourseTypes] = useState([]);
  const [formData, setFormData] = useState({ name: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadCourseTypes();
  }, []);

  const loadCourseTypes = () => {
    setCourseTypes(courseTypesService.getAll());
  };

  const handleChange = (e) => {
    setFormData({ name: e.target.value });
    setError('');
    setSuccess('');
  };

  const validate = (name) => {
    if (!name || !name.trim()) {
      return 'Course type name is required';
    }
    if (name.trim().length < 2) {
      return 'Course type name must be at least 2 characters';
    }
    const existing = courseTypes.find(
      ct => ct.name.toLowerCase() === name.trim().toLowerCase() && ct.id !== editingId
    );
    if (existing) {
      return 'Course type with this name already exists';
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
        const updated = courseTypesService.update(editingId, formData.name);
        if (updated) {
          setSuccess('Course type updated successfully!');
          setEditingId(null);
        } else {
          setError('Failed to update course type');
        }
      } else {
        courseTypesService.create(formData.name);
        setSuccess('Course type created successfully!');
      }
      setFormData({ name: '' });
      loadCourseTypes();
      setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleEdit = (courseType) => {
    setFormData({ name: courseType.name });
    setEditingId(courseType.id);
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
    if (window.confirm('Are you sure you want to delete this course type? This will also delete related course offerings.')) {
      try {
        courseTypesService.delete(id);
        setSuccess('Course type deleted successfully!');
        loadCourseTypes();
        if (editingId === id) {
          handleCancel();
        }
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to delete course type');
      }
    }
  };

  return (
    <div className="course-types-container">
      <h2>Course Types Management</h2>
      
      <form onSubmit={handleSubmit} className="form-card">
        <h3>{editingId ? 'Update Course Type' : 'Create New Course Type'}</h3>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="form-group">
          <label htmlFor="courseTypeName">Course Type Name</label>
          <input
            type="text"
            id="courseTypeName"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Individual, Group, Special"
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
        <h3>Existing Course Types</h3>
        {courseTypes.length === 0 ? (
          <p className="empty-message">No course types created yet. Create one above!</p>
        ) : (
          <div className="list-container">
            {courseTypes.map(courseType => (
              <div key={courseType.id} className="list-item">
                <div className="item-content">
                  <span className="item-name">{courseType.name}</span>
                </div>
                <div className="item-actions">
                  <button
                    onClick={() => handleEdit(courseType)}
                    className="btn btn-sm btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(courseType.id)}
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

export default CourseTypes;

