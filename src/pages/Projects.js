import axios from "axios";
import { useEffect, useState } from "react";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=6"
      );
      setProjects(response.data);
    } catch (err) {
      setError("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const addOrUpdateProject = async () => {
    if (!title.trim() || !body.trim()) {
      alert("Title and description are required!");
      return;
    }

    if (editingId) {
      // Update existing project
      try {
        const response = await axios.put(
          `https://jsonplaceholder.typicode.com/posts/${editingId}`,
          { title, body }
        );
        setProjects(
          projects.map((p) => (p.id === editingId ? response.data : p))
        );
        setEditingId(null);
      } catch {
        alert("Failed to update project");
      }
    } else {
      // Add new project
      try {
        const response = await axios.post(
          "https://jsonplaceholder.typicode.com/posts",
          { title, body }
        );
        setProjects([response.data, ...projects]);
      } catch {
        alert("Failed to add project");
      }
    }

    setTitle("");
    setBody("");
  };

  const deleteProject = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setProjects(projects.filter((project) => project.id !== id));
    } catch {
      alert("Failed to delete project");
    }
  };

  const startEdit = (project) => {
    setTitle(project.title);
    setBody(project.body);
    setEditingId(project.id);
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="projects">
      <h1>Projects Dashboard</h1>

      <div className="project-form">
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Project Description"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>

        <button onClick={addOrUpdateProject}>
          {editingId ? "Update Project" : "Add Project"}
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="project-container">
        {filteredProjects.length === 0 ? (
          <p>No projects found</p>
        ) : (
          filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.body}</p>

              <button onClick={() => startEdit(project)}>Edit</button>
              <button
                className="delete-btn"
                onClick={() => deleteProject(project.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Projects;
