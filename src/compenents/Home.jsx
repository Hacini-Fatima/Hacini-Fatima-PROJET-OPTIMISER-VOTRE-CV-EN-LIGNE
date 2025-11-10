import About from './AboutMe';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './css/home.css';

export default function Home () {

    const aboutRef = useRef(null);
    const scrollToAbout = () => {
        aboutRef.current?.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    };

    return (
        <div>
            <section id="slider" class="text-light text-center position-relative">
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center px-3">
                    <h1 class="mb-2 mb-md-3 fw-normal display-4 display-md-3 display-lg-2">Bonjour, je suis John Doe</h1>
                    <h2 className="mb-3 mb-md-4 h3 h2-md h1-lg">Développeur web full-stack</h2>
                    <Link 
                        className="btn btn-primary btn-lg"
                        role="button"
                        onClick={scrollToAbout}>
                        En savoir plus
                    </Link>
                </div>
            </section>

            <div>
                <section ref={aboutRef}>
                    <About />
                </section>
                
            </div>
        </div>
    );
}