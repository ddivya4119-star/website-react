import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Navbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>Mounika Portfolio</h2>

        <div style={{ display: "flex", gap: "15px" }}>
          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("about")}>
            About
          </button>

          <button onClick={() => setPage("projects")}>
            Projects
          </button>

          <button onClick={() => setPage("contact")}>
            Contact
          </button>
        </div>
      </div>

      {/* HOME PAGE */}
      {page === "home" && (
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <h1
            style={{
              fontSize: "50px",
              color: "blue",
            }}
          >
            Hi, I'm Mounika
          </h1>

          <h2>Frontend Developer</h2>

          <p
            style={{
              marginTop: "20px",
              fontSize: "20px",
              lineHeight: "35px",
            }}
          >
            Welcome to my portfolio website.
            I am learning frontend development
            using HTML, CSS, React, and TypeScript.
            I enjoy creating beautiful websites
            and beginner projects.
          </p>

          {/* Buttons */}
          <div style={{ marginTop: "25px" }}>
            <button
              style={{
                padding: "12px 25px",
                backgroundColor: "blue",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Download Resume
            </button>

            <button
              onClick={() => setPage("contact")}
              style={{
                marginLeft: "15px",
                padding: "12px 25px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Contact Me
            </button>
          </div>
        </div>
      )}

      {/* ABOUT PAGE */}
      {page === "about" && (
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <h1>About Me</h1>

          <p
            style={{
              marginTop: "20px",
              fontSize: "18px",
              lineHeight: "35px",
            }}
          >
            My name is Mounika.
            I am a beginner frontend developer.
            I am currently learning React and
            TypeScript to build modern websites.
            My goal is to become a full stack
            developer in the future.
          </p>

          <h2 style={{ marginTop: "30px" }}>
            Education
          </h2>

          <ul
            style={{
              marginTop: "15px",
              lineHeight: "35px",
              fontSize: "18px",
            }}
          >
            <li>BSc Computer Science</li>
            <li>Learning React Development</li>
            <li>Practicing Frontend Projects</li>
          </ul>

          <h2 style={{ marginTop: "30px" }}>
            Skills
          </h2>

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              HTML
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              CSS
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              JavaScript
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              React
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              TypeScript
            </div>
          </div>
        </div>
      )}

      {/* PROJECTS PAGE */}
      {page === "projects" && (
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <h1>Projects</h1>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "25px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "25px",
                borderRadius: "10px",
                width: "250px",
              }}
            >
              <h2>Weather App</h2>

              <p style={{ marginTop: "15px" }}>
                Built using React and TypeScript.
                Shows weather information.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "25px",
                borderRadius: "10px",
                width: "250px",
              }}
            >
              <h2>Portfolio Website</h2>

              <p style={{ marginTop: "15px" }}>
                Personal portfolio website with
                navigation and sections.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#dbeafe",
                padding: "25px",
                borderRadius: "10px",
                width: "250px",
              }}
            >
              <h2>Todo App</h2>

              <p style={{ marginTop: "15px" }}>
                Task management application using
                React hooks.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <div
          style={{
            backgroundColor: "white",
            marginTop: "30px",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <h1>Contact Me</h1>

          <p
            style={{
              marginTop: "20px",
              fontSize: "18px",
            }}
          >
            Email: mounika@example.com
          </p>

          <p
            style={{
              marginTop: "10px",
              fontSize: "18px",
            }}
          >
            Phone: 9876543210
          </p>

          <h2 style={{ marginTop: "30px" }}>
            Send Message
          </h2>

          <input
            type="text"
            placeholder="Enter your name"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          />

          <input
            type="email"
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
            }}
          />

          <textarea
            placeholder="Enter your message"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              height: "120px",
            }}
          />

          <button
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </div>
      )}
    </div>
  );
}

export default App;