
import ImgHeader from './img/banner.jpg'
import { useState } from 'react'

export default function Services () {

    const [hoverIcons, setHoverIcons] = useState(null);

    const services = [
        {
            id: 1,
            icon: "bi bi-display",
            title: "UX DESIGN",
            description: <>L' <strong>UX Design</strong> est une méthode de conception centrée sur l'utilisateur. Son but est d'offrir une expérience de navigation optimale à l'internaute.</>
        },
        {
            id: 2,
            icon: "bi bi-file-earmark-code",
            title: "DEVELOPPEMENT WEB",
            description: <>Le <strong>développement de site web </strong> repose sur l'utilisation des langages HTML, CSS, JavaScript et PHP.</>
        },
        {
            id: 3,
            icon: "bi bi-search-heart-fill",
            title: "REFERENCEMENT",
            description: <>Le <strong>référencement naturel d'un site, </strong> aussi appelé SEO, consiste à mettre des techniques en oeuvre pour améliorer sa position dans les résultats des moteurs de recherche.</>
        }
    ]

    const getIconColor = (servicesId) => {
        return hoverIcons === servicesId ? '#cde1f8' : '#0d6efd';
    };

    return(
        <section id="services" className="services-section bg-light">
            <div className="container-fluid p-0">
                <img 
                src={ImgHeader} alt="Services de développement web" 
                className="w-100" 
                style={{
                    height: 'auto',
                    minHeight: '250px',
                    maxHeight: '70vh',
                    objectFit: 'cover',
                    objectPosition: 'center'
                }}/>
            </div>
            <div className="text-center p-4">
                <h2 className="mb-3">MON OFFRE DE SERVICES</h2>
                <p className="lead mb-3">Voici les présentations sur lesquelles je peux intervenir.</p>
                <div className="border-bottom border-primary border-3 w-25 mx-auto py-2"></div>
            </div>
            {/* Cards */}
            <div className='container'>
                <div className='row mb-5 p-4 g-4'>
                    {services.map((services, index) => (
                        <div className="col-lg-4 col-md-4 col-sm-12" key={services.id || index}>
                            <div className="card-body text-center shadow rounded p-4 my-4 h-100 bg-white"
                                    onMouseEnter={() => setHoverIcons(services.id)}
                                    onMouseLeave={() => setHoverIcons(null)}
                                    style={{ transition: 'all 0.3s ease' }}>
                                <div className="mb-3">
                                    <i 
                                        className={`${services.icon} fs-3`}
                                        style={{color: getIconColor(services.id),
                                        transition: 'color 0.3s ease'
                                        }}>
                                    </i>
                                </div>
                                <h3 className="card-title m-1 mb-2 md-3 fw-bold fs-5">{services.title}</h3>
                                <p className="card-text">{services.description}</p>
                            </div>
                        </div>
                    ))}
                </div>  
            </div>
            
        </section>

    )
}