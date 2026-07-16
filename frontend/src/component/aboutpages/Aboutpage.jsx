import React from "react";
import './About.css';
import { FaDownload, FaInstagram, FaTwitter, FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";

const Aboutpage = () => {
  return (
    <section className="container about-section text-white py-5">
      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-lg-4 text-center" data-aos="fade-right">

          <div className="profile-img-container">
            <img src="./sourabh2.jpg" alt="Profile" className="profile-img" />
          </div>

          <div className="social-icons mt-3">
            <a href="https://www.instagram.com/mr.sourabh45/"><FaInstagram /></a>
            <a href="https://x.com/sourabhsin44760/"><FaTwitter /></a>
            <a href="https://www.facebook.com/SourabhSingh/"><FaFacebook /></a>
            <a href="https://www.linkedin.com/in/sourabh-singh-3164933b9/"><FaLinkedin /></a>
            <a href="https://github.com/Sourabhrewa/"><FaGithub/></a>
          </div>

          <h4 className="section-subtitle mt-4">Information</h4>
          <h2 className="section-title">About Me</h2>

          <p className="about-text">
            I’m <strong>Sourabh Singh</strong>, a passionate Full Stack Developer
            who enjoys building scalable and user-friendly web applications.
            I love working across frontend and backend technologies to create
            seamless digital experiences.
          </p>

          <p className="quote">
            I love working on ideas that have the potential to shape the future and create a positive impact on humanity 🚀
          </p>

                    <a href="/sourabh_resume.pdf" className="download-btn mt-4" download={'Sourabh.pdf'}>
     
            Download CV <FaDownload className="ms-2" />
          </a>
        </div>


        {/* RIGHT SIDE */}
        <div className="col-lg-8">
          <div className="row g-4">


            <SkillCard
              title1="Frontend"
              title2="Web"
              skills={["React.js", "Bootstrap", "HTML", "CSS", "JavaScript"]}
            />

            <SkillCard
              title1="Backend"
              title2="Web"
              skills={["Express", "Node.js",]}
            />

            
            <SkillCard
              title1="Database"
              title2=""
              skills={["MongoDB",  "MySql"]}
            />

            
            <SkillCard
              title1="version"
              title2="control"
              skills={["Git","Github"]}
            />



          </div>
        </div>

      </div>
    </section>
  );
};


/* reusable skill card component */
const SkillCard = ({ title1, title2, skills }) => {
  return (
    <div className="col-md-6" data-aos="fade-up">
      <div className="about-card p-4 rounded">

        <h3>{title1}</h3>
        <h3 className="mb-3">{title2}</h3>

        {skills.map((skill, index) => (
          <p key={index} className="skill-text">{skill}</p>
        ))}

      </div>
    </div>
  );
};

export default Aboutpage;