import './contact.css';
import facebookIcon from '../../assets/facebook-icon.png';
import twitterIcon from '../../assets/twitter.png';
import youtubeIcon from '../../assets/youtube.png';
import instagramIcon from '../../assets/instagram.png';
import React, { useRef ,useEffect } from 'react';
import emailjs from '@emailjs/browser';


const Contact = () => {
    const form = useRef(null);

    // 1. Initialize EmailJS once when the component mounts
    useEffect(() => {
        emailjs.init('mRZR_eB7AANzY8ytRnpm'); // YOUR PUBLIC KEY HERE
    }, []);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_q248v51',   // Service ID
            'template_p62xjiy',  // Template ID
            form.current ,        // Form Reference
            'mRZR_eB7AANzY8ytR'
            // REMOVE the object with publicKey from here
        )
        .then(() => {
            alert('Email sent successfully!');
            e.target.reset();
        }, (error) => {
            console.log('FAILED...', error);
            alert('Failed to send: ' + JSON.stringify(error));
        });
    };

    return (
        <div id='contactPage'>
            <div id="contact">
                <h1 className="contactPageTitle">Contact Me</h1>
                <span className="contactDesc">
                    Please fill out the form below to discuss any internship opportunities.
                </span>

                <form className="contactForm" ref={form} onSubmit={sendEmail}>
                    <input type="text" className="name" placeholder='Your name' name='from_name' required />
                    <input type="email" className="email" placeholder='Your Email' name='from_email' required />
                    <textarea name="message" placeholder='Your Message' rows={5} className='msg' required ></textarea>

                    <button type="submit" className='submitBtn'>Submit</button>

                    <div className="links">
                        <img src={facebookIcon} alt="Facebook" className="link" />
                        <img src={twitterIcon} alt="Twitter" className="link" />
                        <img src={youtubeIcon} alt="YouTube" className="link" />
                        <img src={instagramIcon} alt="Instagram" className="link" />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;
