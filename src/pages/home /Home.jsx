import "./Home.css";
import Me2 from "../../assets/images/Me2.png";
function Home() {
    return (
        <div className="home" id="home">
            <div className="home-content">
                <div className="text">
                    <div className="valide">
                        <img src={Me2} alt="Ashish" />
                        <p>"Build it, break it, learn it."</p>
                    </div>
                    <div className="text-info">
                        <div className="title1">
                            <h1>Hi, I'm <span>Ashish</span></h1>
                        </div>
                        <div className="paraga">
                            <p>
                                Aspiring AI builder and tech enthusiast passionate about creating
                                intelligent systems and modern web applications.
                                I turn ideas into real working products with a focus on AI, automation, and clean code.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="btn1">
                    <a href="#">Download CV</a>
                    <a href="#project">Explore My Projects</a>
                </div>
            </div>
            <div className="photo">
                    <img src={Me2} alt="Ashish" />
            </div>
        </div>
    )
}
export default Home;Home.jsx
