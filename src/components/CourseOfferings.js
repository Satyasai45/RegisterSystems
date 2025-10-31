import React, { useState, useEffect } from 'react';
import { courseOfferingsService, coursesService, courseTypesService } from '../services/dataService';
import './CourseOfferings.css';

const CourseOfferings = () => {
  const [courseOfferings, setCourseOfferings] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseTypes, setCourseTypes] = useState([]);
  const [formData, setFormData] = useState({ courseId: '', courseTypeId: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setCourseOfferings(courseOfferingsService.getAll());
    setCourses(coursesService.getAll());
    setCourseTypes(courseTypesService.getAll());
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const getOfferingDisplayName = (offering) => {
    const course = courses.find(c => c.id === offering.courseId);
    const courseType = courseTypes.find(ct => ct.id === offering.courseTypeId);
    return course && courseType ? `${courseType.name} - ${course.name}` : 'Unknown';
  };

  const validate = (courseId, courseTypeId) => {
    if (!courseId || !courseTypeId) {
      return 'Both course and course type are required';
    }
    const existing = courseOfferings.find(
      co => co.courseId === courseId && 
            co.courseTypeId === courseTypeId && 
            co.id !== editingId
    );
    if (existing) {
      return 'This course offering already exists';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate(formData.courseId, formData.courseTypeId);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (editingId) {
        const updated = courseOfferingsService.update(
          editingId,
          formData.courseId,
          formData.courseTypeId
        );
        if (updated) {
          setSuccess('Course offering updated successfully!');
          setEditingId(null);
        } else {
          setError('Failed to update course offering');
        }
      } else {
        courseOfferingsService.create(formData.courseId, formData.courseTypeId);
        setSuccess('Course offering created successfully!');
      }
      setFormData({ courseId: '', courseTypeId: '' });
      loadData();
      setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleEdit = (offering) => {
    setFormData({
      courseId: offering.courseId,
      courseTypeId: offering.courseTypeId
    });
    setEditingId(offering.id);
    setError('');
    setSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setFormData({ courseId: '', courseTypeId: '' });
    setEditingId(null);
    setError('');
    setSuccess('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course offering? This will also delete related student registrations.')) {
      try {
        courseOfferingsService.delete(id);
        setSuccess('Course offering deleted successfully!');
        loadData();
        if (editingId === id) {
          handleCancel();
        }
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to delete course offering');
      }
    }
  };

  return (
    <div className="course-offerings-container">
      <h2>Course Offerings Management</h2>
      
      {courses.length === 0 || courseTypes.length === 0 ? (
        <div className="warning-message">
          <p>⚠️ Please create at least one Course and one Course Type before creating course offerings.</p>
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="form-card">
            <h3>{editingId ? 'Update Course Offering' : 'Create New Course Offering'}</h3>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <div className="form-group">
              <label htmlFor="courseTypeId">Course Type</label>
              <select
                id="courseTypeId"
                name="courseTypeId"
                value={formData.courseTypeId}
                onChange={handleChange}
                required
              >
                <option value="">Select Course Type</option>
                {courseTypes.map(ct => (
                  <option key={ct.id} value={ct.id}>{ct.name}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="courseId">Course</label>
              <select
                id="courseId"
                name="courseId"
                value={formData.courseId}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>
                {courses.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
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
        </>
      )}

      <div className="list-section">
        <h3>Available Course Offerings</h3>
        {courseOfferings.length === 0 ? (
          <p className="empty-message">No course offerings created yet. Create one above!</p>
        ) : (
          <div className="list-container">
            {courseOfferings.map(offering => (
              <div key={offering.id} className="list-item">
                <div className="item-content">
                  <span className="item-name">{getOfferingDisplayName(offering)}</span>
                </div>
                <div className="item-actions">
                  <button
                    onClick={() => handleEdit(offering)}
                    className="btn btn-sm btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(offering.id)}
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

export default CourseOfferings;

