import "./About.css";
import Me from "../../assets/images/Me.jpg";
import Skills from "./Skills";
function About() {
    return (
        <div className="about" id="about">
            <div className="about-content">
                <div className="text">
                    <div className="title2">
                        <h1>About Me</h1>
                    </div>
                    <div className="parag">
                        <p>I'm Ashish Yadav, an aspiring AI builder and tech enthusiast passionate about
                            building innovative AI systems and modern web applications.
                            I enjoy experimenting with new technologies and turning ideas into real working products,
                            with a focus on AI, automation, and scalable digital solutions.
                            Driven by curiosity and a builder mindset, I aim to create impactful
                            products that combine performance, functionality, and clean design.</p>
                    </div>
                    <div className="info">
                        <div className="card">
                            <h3>5<span>+</span></h3>
                            <p>Projects Completed</p>
                            <p>Working with modern frameworks and tools</p>
                        </div>
                        <div className="card">
                            <h3>1<span>+</span></h3>
                            <p>Years of Experience</p>
                        </div>
                    </div>
                </div>
                <div className="img">
                    <img src={Me} alt="Ashish Yadav" />
                </div>
            </div>
            <Skills/>
        </div>
    )
}
export default About;
