const PASCAL_COURSES_KEY = 'pascal_courses';

const CoursesDB = {
    load() {
        try {
            return JSON.parse(localStorage.getItem(PASCAL_COURSES_KEY) || '[]');
        } catch {
            return [];
        }
    },
    save(courses) {
        localStorage.setItem(PASCAL_COURSES_KEY, JSON.stringify(courses));
    },
};
