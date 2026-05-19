import { useState } from "react";

function Blog() {
  const blogs = [
    {
      title: "React Best Practices",
      description: "Learn modern React concepts and patterns.",
      author: "John Doe",
      date: "May 10, 2026",
      content: "In this article, we explore React best practices such as component reusability, hooks, and performance optimization..."
    },
    {
      title: "Responsive Design",
      description: "Tips to create websites that adapt beautifully.",
      author: "Jane Smith",
      date: "May 12, 2026",
      content: "Responsive design ensures your website looks great on all devices. We'll cover CSS Grid, Flexbox, and media queries..."
    },
    {
      title: "Hooks in React",
      description: "Deep dive into useState and useEffect.",
      author: "Alex Johnson",
      date: "May 15, 2026",
      content: "React hooks revolutionized functional components. This blog explains useState for state management and useEffect for side effects..."
    }
  ];

  const [selectedBlog, setSelectedBlog] = useState(null);

  const openModal = (blog) => {
    setSelectedBlog(blog);
  };

  const closeModal = () => {
    setSelectedBlog(null);
  };

  return (
    <div className="blog">
      <section className="blog-hero">
        <h1>Latest Blogs</h1>
        <p>Stay updated with our latest articles on web development and design.</p>
      </section>

      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index}>
            <div className="blog-content">
              <h2>{blog.title}</h2>
              <p>{blog.description}</p>
              <span className="blog-meta">
                By {blog.author} • {blog.date}
              </span>
            </div>

            <div className="overlay">
              <button className="read-btn" onClick={() => openModal(blog)}>
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      <section className="blog-cta">
        <h2>Want More Insights?</h2>
        <p>Subscribe to our newsletter and never miss an update.</p>
        <button className="cta-btn">Subscribe</button>
      </section>

      {/* Modal */}
      {selectedBlog && (
        <div className="modal">
          <div className="modal-content">
            <h2>{selectedBlog.title}</h2>
            <p className="modal-meta">
              By {selectedBlog.author} • {selectedBlog.date}
            </p>
            <p>{selectedBlog.content}</p>
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Blog;
