import React, { useState, useEffect } from 'react';
import {
  studentRegistrationsService,
  courseOfferingsService,
  coursesService,
  courseTypesService
} from '../services/dataService';
import './StudentRegistrations.css';

const StudentRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [courseOfferings, setCourseOfferings] = useState([]);
  const [filteredOfferings, setFilteredOfferings] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseTypes, setCourseTypes] = useState([]);
  const [selectedCourseOfferingId, setSelectedCourseOfferingId] = useState('');
  const [selectedCourseTypeFilter, setSelectedCourseTypeFilter] = useState('');
  const [formData, setFormData] = useState({ studentName: '', courseOfferingId: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterOfferings();
  }, [selectedCourseTypeFilter, courseOfferings]);

  const loadData = () => {
    setRegistrations(studentRegistrationsService.getAll());
    setCourseOfferings(courseOfferingsService.getAll());
    setCourses(coursesService.getAll());
    setCourseTypes(courseTypesService.getAll());
  };

  const filterOfferings = () => {
    if (!selectedCourseTypeFilter) {
      setFilteredOfferings(courseOfferings);
    } else {
      const filtered = courseOfferings.filter(
        co => co.courseTypeId === selectedCourseTypeFilter
      );
      setFilteredOfferings(filtered);
    }
  };

  const getOfferingDisplayName = (offering) => {
    const course = courses.find(c => c.id === offering.courseId);
    const courseType = courseTypes.find(ct => ct.id === offering.courseTypeId);
    return course && courseType ? `${courseType.name} - ${course.name}` : 'Unknown';
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleFilterChange = (e) => {
    setSelectedCourseTypeFilter(e.target.value);
    setSelectedCourseOfferingId('');
    setFormData({ ...formData, courseOfferingId: '' });
  };

  const handleOfferingSelect = (e) => {
    const offeringId = e.target.value;
    setSelectedCourseOfferingId(offeringId);
    setFormData({ ...formData, courseOfferingId: offeringId });
  };

  const validate = (studentName, courseOfferingId) => {
    if (!studentName || !studentName.trim()) {
      return 'Student name is required';
    }
    if (studentName.trim().length < 2) {
      return 'Student name must be at least 2 characters';
    }
    if (!courseOfferingId) {
      return 'Please select a course offering';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate(formData.studentName, formData.courseOfferingId);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      studentRegistrationsService.create(formData.studentName, formData.courseOfferingId);
      setSuccess('Student registered successfully!');
      setFormData({ studentName: '', courseOfferingId: '' });
      setSelectedCourseOfferingId('');
      loadData();
      setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
    } catch (err) {
      setError('An error occurred. Please try again.');
    }
  };

  const handleDeleteRegistration = (id) => {
    if (window.confirm('Are you sure you want to remove this student registration?')) {
      try {
        studentRegistrationsService.delete(id);
        setSuccess('Student registration removed successfully!');
        loadData();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Failed to remove student registration');
      }
    }
  };

  const getRegistrationsForOffering = (offeringId) => {
    return registrations.filter(reg => reg.courseOfferingId === offeringId);
  };

  const selectedOfferingsRegistrations = selectedCourseOfferingId
    ? getRegistrationsForOffering(selectedCourseOfferingId)
    : [];

  return (
    <div className="student-registrations-container">
      <h2>Student Registrations</h2>

      <div className="registration-section">
        <form onSubmit={handleSubmit} className="form-card">
          <h3>Register Student for Course Offering</h3>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          {courseTypes.length === 0 ? (
            <div className="warning-message">
              <p>⚠️ Please create Course Types, Courses, and Course Offerings first.</p>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="courseTypeFilter">Filter by Course Type (Optional)</label>
                <select
                  id="courseTypeFilter"
                  value={selectedCourseTypeFilter}
                  onChange={handleFilterChange}
                >
                  <option value="">All Course Types</option>
                  {courseTypes.map(ct => (
                    <option key={ct.id} value={ct.id}>{ct.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="courseOfferingId">Course Offering</label>
                <select
                  id="courseOfferingId"
                  name="courseOfferingId"
                  value={formData.courseOfferingId}
                  onChange={handleOfferingSelect}
                  required
                >
                  <option value="">Select Course Offering</option>
                  {filteredOfferings.map(offering => (
                    <option key={offering.id} value={offering.id}>
                      {getOfferingDisplayName(offering)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="studentName">Student Name</label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleFormChange}
                  placeholder="Enter student name"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Register Student
                </button>
              </div>
            </>
          )}
        </form>
      </div>

      <div className="list-section">
        <h3>View Registered Students by Course Offering</h3>

        {courseOfferings.length === 0 ? (
          <p className="empty-message">No course offerings available yet.</p>
        ) : (
          <>
            <div className="form-group">
              <label htmlFor="viewOfferingSelect">Select Course Offering</label>
              <select
                id="viewOfferingSelect"
                value={selectedCourseOfferingId}
                onChange={(e) => {
                  setSelectedCourseOfferingId(e.target.value);
                }}
              >
                <option value="">Select a Course Offering</option>
                {courseOfferings.map(offering => (
                  <option key={offering.id} value={offering.id}>
                    {getOfferingDisplayName(offering)}
                  </option>
                ))}
              </select>
            </div>

            {selectedCourseOfferingId && (
              <div className="registrations-display">
                <h4>
                  Registered Students for: {
                    getOfferingDisplayName(
                      courseOfferings.find(co => co.id === selectedCourseOfferingId)
                    )
                  }
                </h4>
                {selectedOfferingsRegistrations.length === 0 ? (
                  <p className="empty-message">No students registered for this course offering yet.</p>
                ) : (
                  <div className="list-container">
                    {selectedOfferingsRegistrations.map(registration => (
                      <div key={registration.id} className="list-item">
                        <div className="item-content">
                          <span className="item-name">{registration.studentName}</span>
                        </div>
                        <div className="item-actions">
                          <button
                            onClick={() => handleDeleteRegistration(registration.id)}
                            className="btn btn-sm btn-delete"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default StudentRegistrations;

