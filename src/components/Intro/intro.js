import React from 'react'
import { Element } from 'react-scroll'
import './intro.css'
import bg from '../../assets/formalN.jpg'
import btnImg from '../../assets/hireme.png'
import { Link } from 'react-scroll/modules'

const Intro = () => {
  return (
    <Element name="intro">
      <section id="intro">
          <div class="introtext">
              <span class="introcontent">Hello,</span>
              <span class="introinfo">I'm <span class="introname">RADHIKA VARMA<br/>BTech CSE Student</span></span>
              <p class="introPara">Motivated and detail-oriented Computer Science student with a strong interest in web development, 
    UI/UX design, and emerging technologies. Experienced in hackathons that enhanced creativity, 
    teamwork, and technical problem-solving skills. Eager to apply design-driven thinking and coding 
    expertise to build user-focused and impactful digital solutions.</p>
              <Link><button class="hiremebtn"><img src={btnImg} alt="Hire Me" class=""/>Hire Me</button></Link>
          </div>
          <img src={bg} alt="" class="introimage"/>
      </section>
    </Element>
  );
};

export default Intro;
