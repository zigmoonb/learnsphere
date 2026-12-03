
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Course data
const courses = [
  {
    id: 1,
    title: "Introduction to Python Programming",
    category: "Programming",
    level: "Beginner",
    duration: "8 Hours",
    icon: "🐍",
    description: "Learn Python fundamentals through practical examples."
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    category: "Web Development",
    level: "Intermediate",
    duration: "15 Hours",
    icon: "💻",
    description: "Build modern websites using frontend and backend technologies."
  },
  {
    id: 3,
    title: "Cloud Computing with AWS",
    category: "Cloud Computing",
    level: "Intermediate",
    duration: "10 Hours",
    icon: "☁️",
    description: "Understand cloud services, deployment and infrastructure."
  },
  {
    id: 4,
    title: "DevOps and Docker Essentials",
    category: "DevOps",
    level: "Beginner",
    duration: "12 Hours",
    icon: "🐳",
    description: "Learn containers, Docker and modern DevOps practices."
  },
  {
    id: 5,
    title: "Artificial Intelligence Fundamentals",
    category: "Artificial Intelligence",
    level: "Beginner",
    duration: "9 Hours",
    icon: "🤖",
    description: "Explore AI concepts and applications."
  },
  {
    id: 6,
    title: "Data Analytics with Python",
    category: "Data Science",
    level: "Intermediate",
    duration: "11 Hours",
    icon: "📊",
    description: "Analyse data and create meaningful business insights."
  }
];

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to LearnSphere Backend API!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "LearnSphere backend is running!"
  });
});

// Get all courses
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// Course lessons
const lessons = {
  1: [
    { id: 1, title: "Introduction to Python", duration: "12 min", video: "https://www.youtube.com/embed/kqtD5dpn9C8" },
    { id: 2, title: "Variables and Data Types", duration: "15 min", video: "https://www.youtube.com/embed/khKv-8q7YmY" },
    { id: 3, title: "Python Operators", duration: "18 min", video: "https://www.youtube.com/embed/v5MR5JnKcZI" }
  ],
  2: [
    { id: 1, title: "Introduction to Web Development", duration: "15 min", video: "https://www.youtube.com/embed/nu_pCVPKzTk" },
    { id: 2, title: "HTML and CSS Basics", duration: "20 min", video: "https://www.youtube.com/embed/G3e-cpL7ofc" }
  ],
  3: [
    { id: 1, title: "Introduction to Cloud Computing", duration: "15 min", video: "https://www.youtube.com/embed/2LaAJq1lB1Q" },
    { id: 2, title: "Getting Started with AWS", duration: "20 min", video: "https://www.youtube.com/embed/ulprqHHWlng" }
  ],
  4: [
    { id: 1, title: "Introduction to DevOps", duration: "12 min", video: "https://www.youtube.com/embed/0yWAtQ6wYNM" },
    { id: 2, title: "Docker Fundamentals", duration: "18 min", video: "https://www.youtube.com/embed/fqMOX6JJhGo" },
    { id: 3, title: "Working with Docker Containers", duration: "20 min", video: "https://www.youtube.com/embed/pg19Z8LL06w" }
  ],
  5: [
    { id: 1, title: "What is Artificial Intelligence?", duration: "15 min", video: "https://www.youtube.com/embed/ad79nYk2keg" },
    { id: 2, title: "Introduction to Machine Learning", duration: "20 min", video: "https://www.youtube.com/embed/ukzFI9rgwfU" }
  ],
  6: [
    { id: 1, title: "Introduction to Data Analytics", duration: "15 min", video: "https://www.youtube.com/embed/yZvFH7B6gKI" },
    { id: 2, title: "Data Analysis with Python", duration: "20 min", video: "https://www.youtube.com/embed/r-uOLxNrNk8" }
  ]
};

// Get lessons for a particular course
app.get("/api/courses/:id/lessons", (req, res) => {
  const courseId = req.params.id;

  if (!lessons[courseId]) {
    return res.status(404).json({
      message: "Lessons not found"
    });
  }

  res.json(lessons[courseId]);
});


// Start server
app.listen(PORT, () => {
  console.log(`LearnSphere backend running on port ${PORT}`);
});
