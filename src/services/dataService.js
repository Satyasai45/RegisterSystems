// Data service for localStorage management

const STORAGE_KEYS = {
  COURSE_TYPES: 'courseTypes',
  COURSES: 'courses',
  COURSE_OFFERINGS: 'courseOfferings',
  STUDENT_REGISTRATIONS: 'studentRegistrations'
};

// Course Types Service
export const courseTypesService = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEYS.COURSE_TYPES);
    return data ? JSON.parse(data) : [];
  },
  create: (name) => {
    const items = courseTypesService.getAll();
    const newItem = {
      id: Date.now().toString(),
      name: name.trim()
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEYS.COURSE_TYPES, JSON.stringify(items));
    return newItem;
  },
  update: (id, name) => {
    const items = courseTypesService.getAll();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].name = name.trim();
      localStorage.setItem(STORAGE_KEYS.COURSE_TYPES, JSON.stringify(items));
      return items[index];
    }
    return null;
  },
  delete: (id) => {
    const items = courseTypesService.getAll();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.COURSE_TYPES, JSON.stringify(filtered));
    // Cascade delete: remove related course offerings and registrations
    const offerings = courseOfferingsService.getAll();
    const offeringIdsToDelete = offerings
      .filter(offering => offering.courseTypeId === id)
      .map(offering => offering.id);
    const filteredOfferings = offerings.filter(offering => offering.courseTypeId !== id);
    localStorage.setItem(STORAGE_KEYS.COURSE_OFFERINGS, JSON.stringify(filteredOfferings));
    // Delete related student registrations
    const registrations = studentRegistrationsService.getAll();
    const filteredRegistrations = registrations.filter(
      reg => !offeringIdsToDelete.includes(reg.courseOfferingId)
    );
    localStorage.setItem(STORAGE_KEYS.STUDENT_REGISTRATIONS, JSON.stringify(filteredRegistrations));
    return true;
  }
};

// Courses Service
export const coursesService = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEYS.COURSES);
    return data ? JSON.parse(data) : [];
  },
  create: (name) => {
    const items = coursesService.getAll();
    const newItem = {
      id: Date.now().toString(),
      name: name.trim()
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(items));
    return newItem;
  },
  update: (id, name) => {
    const items = coursesService.getAll();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].name = name.trim();
      localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(items));
      return items[index];
    }
    return null;
  },
  delete: (id) => {
    const items = coursesService.getAll();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(filtered));
    // Cascade delete: remove related course offerings and registrations
    const offerings = courseOfferingsService.getAll();
    const offeringIdsToDelete = offerings
      .filter(offering => offering.courseId === id)
      .map(offering => offering.id);
    const filteredOfferings = offerings.filter(offering => offering.courseId !== id);
    localStorage.setItem(STORAGE_KEYS.COURSE_OFFERINGS, JSON.stringify(filteredOfferings));
    // Delete related student registrations
    const registrations = studentRegistrationsService.getAll();
    const filteredRegistrations = registrations.filter(
      reg => !offeringIdsToDelete.includes(reg.courseOfferingId)
    );
    localStorage.setItem(STORAGE_KEYS.STUDENT_REGISTRATIONS, JSON.stringify(filteredRegistrations));
    return true;
  }
};

// Course Offerings Service
export const courseOfferingsService = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEYS.COURSE_OFFERINGS);
    return data ? JSON.parse(data) : [];
  },
  create: (courseId, courseTypeId) => {
    const items = courseOfferingsService.getAll();
    const newItem = {
      id: Date.now().toString(),
      courseId,
      courseTypeId
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEYS.COURSE_OFFERINGS, JSON.stringify(items));
    return newItem;
  },
  update: (id, courseId, courseTypeId) => {
    const items = courseOfferingsService.getAll();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].courseId = courseId;
      items[index].courseTypeId = courseTypeId;
      localStorage.setItem(STORAGE_KEYS.COURSE_OFFERINGS, JSON.stringify(items));
      return items[index];
    }
    return null;
  },
  delete: (id) => {
    const items = courseOfferingsService.getAll();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.COURSE_OFFERINGS, JSON.stringify(filtered));
    // Also delete related student registrations
    const registrations = studentRegistrationsService.getAll();
    const filteredRegistrations = registrations.filter(reg => reg.courseOfferingId !== id);
    localStorage.setItem(STORAGE_KEYS.STUDENT_REGISTRATIONS, JSON.stringify(filteredRegistrations));
    return true;
  },
  getById: (id) => {
    const items = courseOfferingsService.getAll();
    return items.find(item => item.id === id);
  }
};

// Student Registrations Service
export const studentRegistrationsService = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEYS.STUDENT_REGISTRATIONS);
    return data ? JSON.parse(data) : [];
  },
  create: (studentName, courseOfferingId) => {
    const items = studentRegistrationsService.getAll();
    const newItem = {
      id: Date.now().toString(),
      studentName: studentName.trim(),
      courseOfferingId
    };
    items.push(newItem);
    localStorage.setItem(STORAGE_KEYS.STUDENT_REGISTRATIONS, JSON.stringify(items));
    return newItem;
  },
  getByCourseOffering: (courseOfferingId) => {
    const items = studentRegistrationsService.getAll();
    return items.filter(item => item.courseOfferingId === courseOfferingId);
  },
  delete: (id) => {
    const items = studentRegistrationsService.getAll();
    const filtered = items.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.STUDENT_REGISTRATIONS, JSON.stringify(filtered));
    return true;
  }
};

