
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch courses");
        }
        return response.json();
      })
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Learn<span>Sphere</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">LEARN • GROW • ACHIEVE</p>
          <h1>Unlock Your Potential with LearnSphere</h1>
          <p>
            Discover practical online courses and build the skills
            you need for tomorrow's opportunities.
          </p>
          <a href="#courses" className="explore-btn">
            Explore Courses →
          </a>
        </div>
        <div className="hero-icon">🎓</div>
      </section>

      <section className="stats">
        <div><strong>6+</strong><span>Courses</span></div>
        <div><strong>5</strong><span>Learning Categories</span></div>
        <div><strong>100%</strong><span>Practical Learning</span></div>
      </section>

{selectedCourse && (
  <section className="course-details">
    <button
      className="back-btn"
      onClick={() => setSelectedCourse(null)}
    >
      ← Back to Courses
    </button>

    <div className="details-card">
      <div className="course-icon">
        {selectedCourse.icon}
      </div>

      <span className="category">
        {selectedCourse.category}
      </span>

      <h2>{selectedCourse.title}</h2>

      <p>{selectedCourse.description}</p>

      <div className="course-meta">
        <span>Level: {selectedCourse.level}</span>
        <span>Duration: {selectedCourse.duration}</span>
      </div>

      

      <button className="course-btn">
        Start Learning
      </button>
    </div>
  </section>
)}

      <section className="courses-section" id="courses">
        <div className="section-heading">
          <div>
            <p className="eyebrow">START LEARNING TODAY</p>
            <h2>Explore Our Courses</h2>
            <p>Find the right course to develop your skills.</p>
          </div>
        </div>

        <input
          className="search-box"
          type="text"
          placeholder="Search courses or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
{loading && <p>Loading courses...</p>}

{error && (
  <p className="no-results">
    Error loading courses: {error}
  </p>
)}
        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-icon">{course.icon}</div>
              <span className="category">{course.category}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-meta">
                <span>{course.level}</span>
                <span>{course.duration}</span>
              </div>
              <button
  className="course-btn"
  onClick={() => setSelectedCourse(course)}
>
  View Course →
</button>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="no-results">No matching courses found.</p>
        )}
      </section>

      <section className="about-section" id="about">
        <h2>Learning Made Simple</h2>
        <p>
          LearnSphere is a learning platform designed to help
          learners explore technology, develop practical skills
          and prepare for the future.
        </p>
      </section>

      <footer>
        © 2026 LearnSphere | Learn Something New Every Day
      </footer>
    </div>
  );
}

export default App;
