function ProjectCard({ title, body }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

export default ProjectCard;