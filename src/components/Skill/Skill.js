import React from 'react'
import './skill.css'
import UIdesign from '../../assets/ui-design.png';
import webdev from '../../assets/website-design.png';
import { Element } from 'react-scroll';


const Skill = () => {
  return (
    <Element name="skill">
      <section id="skill">
        <h2 className="skills-title">SKILLS</h2>


        <div className="skills-category">
        <h3>Technical Skills</h3>
        <p>Web Development (HTML, CSS, JavaScript, React), C++, Next.js</p>
        </div>


        <div className="skills-category">
        <h3>Design</h3>
        <p>UI/UX Design (Figma, Canva)</p>
        </div>


        <div className="skills-category">
        <h3>Soft Skills</h3>
        <p>Problem Solving & Teamwork, Communication & Presentation</p>
        </div>


        <div className="skills-category">
        <h3>Leadership</h3>
        <p>Leadership & Event Coordination, Curiosity and Continuous Learning</p>
        </div>
      </section>
    </Element>
  );
};

export default Skill;
