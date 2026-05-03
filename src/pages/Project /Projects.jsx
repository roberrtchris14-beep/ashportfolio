import "./Projects.css";
import img1 from "../../assets/images/Cleveroad.jpg";
import img2 from "../../assets/images/Cap.png";
import img3 from "../../assets/images/Weather Forecast Dashboard.jpg";
import img4 from "../../assets/images/WordPress dashboard design concept.jpg";
import img5 from "../../assets/images/Game Dashboard Design.jpg";
import img6 from "../../assets/images/Task manager app.jpg";
const projects = [
  {
    title: "CommitAI",
    img: img1,
    desc: "AI-powered git commit message generator that writes clean, meaningful commits automatically.",
    skills: ["Python", "AI", "Git"]
  },
  {
    title: "dev-launchpad",
    img: img2,
    desc: "Open source productivity toolkit for developers with automation and workflow tools.",
    skills: ["JavaScript", "Node.js", "CLI"]
  },
  {
    title: "HeyMaya.pro",
    img: img3,
    desc: "Freelance platform connecting clients with skilled developers for project collaboration.",
    skills: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "SmileCare Dental",
    img: img4,
    desc: "Dental clinic booking system with appointment scheduling and patient management.",
    skills: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Finance Tracker AI",
    img: img5,
    desc: "AI-powered personal finance tracker that analyzes spending and suggests savings.",
    skills: ["React", "AI", "JavaScript"]
  },
  {
    title: "Portfolio Website",
    img: img6,
    desc: "Personal portfolio to showcase my projects, skills, and developer journey.",
    skills: ["React", "CSS", "Vite"]
  }
];
export default function Project() {
  return (
    <section className="project reveal" id="project">
      <div className="title">
        <h2>Project</h2>
      </div>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.img} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>{skill}</a>
              ))}
            </div>
            <div className="btns">
              <a href="#" className="btn">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="#" className="btn">
                <i className="fas fa-external-link-alt"></i> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
