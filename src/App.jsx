// App component is the main component of our application
function App() {
  // Array of developer objects
  // Each object stores information about one developer
  const developers = [
    {
      name: "Muhammad Adil",
      profession: "Frontend Developer",
      experience: 2,
      image: "https://i.pravatar.cc/150?img=1",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      name: "Ali Khan",
      profession: "Backend Developer",
      experience: 3,
      image: "https://i.pravatar.cc/150?img=2",
      skills: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
    },
    {
      name: "Sara Ahmed",
      profession: "Full Stack Developer",
      experience: 4,
      image: "https://i.pravatar.cc/150?img=3",
      skills: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    },
  ];

  // JSX returned by the component
  return (
    <>
      {/* Page heading */}
      <h1
        style={{
          color: "blue",
          textAlign: "center",
        }}
      >
        Developer Profiles
      </h1>

      {/* Container for all profile cards */}
      <div className="cards-container">
        {/* Loop through developers array */}
        {/* One profile card is created for each developer */}
        {developers.map((developer, index) => (
          <div className="profile-card" key={index} style={{ padding: "20px" }}>
            {/* Developer image */}
            <img
              src={developer.image}
              alt={developer.name}
              className="profile-image"
            />

            {/* Developer name */}
            <h2 className="profile-name" style={{ color: "darkblue" }}>
              {developer.name}
            </h2>

            {/* Profession */}
            <p>
              <strong>Profession:</strong> {developer.profession}
            </p>

            {/* Experience */}
            <p>
              <strong>Experience:</strong> {developer.experience} Years
            </p>

            {/* Skills heading */}
            <h3>Skills</h3>

            {/* Skills list */}
            <ul className="skills-list">
              {/* Loop through skills array */}
              {developer.skills.map((skill, skillIndex) => (
                <li key={skillIndex}>{skill}</li>
              ))}
            </ul>

            {/* Contact button */}
            <button className="contact-button">Contact Me</button>
          </div>
        ))}
      </div>
    </>
  );
}

// Export App component
export default App;
