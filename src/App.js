import React, { useState } from "react";

const LMS = () => {
  const course = {
    title: "React Basics",
    description: "Learn React step by step in an easy way",
    duration: "4 hours",
  };

  const lessonsData = [
    { id: 1, title: "Introduction", description: "This lesson provides an overview of the course structure, objectives, and what you will learn throughout the program.", duration: "1 hour " },
    { id: 2, title: "Basics", description: "In this lesson, you will understand the fundamental concepts required to build a strong foundation in React.", duration: "1 hour" },
    { id: 3, title: "Advanced", description: "This lesson covers advanced React concepts and techniques used to build scalable and efficient applications.", duration: "1 hour" },
    { id: 4, title: "Summary", description: "This lesson summarizes the entire course and helps you revise key concepts before completing the program.", duration: "1 hour" },
  ];

  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
  };

  const markAsCompleted = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      {/* Course Info */}
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p><strong>Duration:</strong> {course.duration}</p>

      {/* Lesson List */}
      <h2>Lessons ({lessonsData.length})</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {lessonsData.map((lesson) => (
          <li
            key={lesson.id}
            onClick={() => handleLessonClick(lesson)}
            style={{
              padding: "10px",
              margin: "5px 0",
              cursor: "pointer",
              backgroundColor: selectedLesson?.id === lesson.id ? "#d3f8d3" : "#f0f0f0",
              borderRadius: "5px",
            }}
          >
            {lesson.title} {completedLessons.includes(lesson.id) && "✅"}
          </li>
        ))}
      </ul>

      {/* Selected Lesson Details */}
      {selectedLesson && (
        <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
          <h3>{selectedLesson.title}</h3>
          <p>{selectedLesson.description}</p>
          <p><strong>Duration:</strong> {selectedLesson.duration}</p>
          <button onClick={() => markAsCompleted(selectedLesson.id)}>Mark as Completed</button>
        </div>
      )}

      {/* Completed Lessons Count */}
      <p style={{ marginTop: "20px" }}>
        Completed Lessons: {completedLessons.length} / {lessonsData.length}
      </p>
    </div>
  );
};

export default LMS;
