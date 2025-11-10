import { Link } from 'react-router-dom';
import './css/footer.css';
import {useRef, useEffect } from 'react';

export default function Footer() {

    const scrollTopBtnRef = useRef(null);

    // Icones des réseaux sociaux
    const Socials = [
        { href: "https://www.GitHub.com", icon: "bi-github" },
        { href: "https://www.twitter.com", icon: "bi-twitter" },
        { href: "https://www.linkedin.com", icon: "bi-linkedin" },
    ];
    // Icône chevron right
    const chevronRight = <i className="bi bi-chevron-right text-primary"></i>;

    // Liens utiles du footer
    const usefulLinks = [
        { label: "Accueil", href: "/", scrollToTop: true , icon: chevronRight},
        { label: "A propos", href: "/about", scrollToTop: true, icon: chevronRight },
        { label: "Services", href: "/services", scrollToTop: true, icon: chevronRight },
        { label: "Me contacter", href: "/contact", scrollToTop: true, icon: chevronRight },
        { label: "Mentions légales",href: "/mention", scrollToTop: true, icon: chevronRight },
    ];
    // Mes réalisations
    const MyRealizations = [
        { label: "Fresh food", href: "/realisations",scrollToTop: true , icon: chevronRight },
        { label: "Restaurant Akira", href: "/realisations",scrollToTop: true , icon: chevronRight },
        { label: "Espace bien-etre", href: "/realisations",scrollToTop: true , icon: chevronRight },

    ];
    // Derniers articles
    const Review = [
        { label: "Coder son site en HTML/CSS", href: "/blog",scrollToTop: true , icon: chevronRight },
        { label: "Vendre ses produits sur le web", href: "/blog",scrollToTop: true , icon: chevronRight },
        { label: "Se positionner sur Google", href: "/blog",scrollToTop: true , icon: chevronRight },
    ]

    // // Fonction pour scroller en haut de la page
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // fonction pour gérer l'affichage du bouton 
    const handlescroll = () => {
        const scrollTopBtn = scrollTopBtnRef.current;
        if (scrollTopBtn) {
            if (window.scrollY > 200) {
                scrollTopBtn.style.display = 'flex' ;
            } else {
                scrollTopBtn.style.display = 'none';
            }
        }
    };

    // initialiser avec Vanilla.js
    useEffect(() => {
        // ajouter l'écouteur d'évenement scroll
        window.addEventListener('scroll', handlescroll);

        // initialiser l'état du bouton au chargement
        handlescroll();

        // nettoyer l'écouteur
        return () => {
            window.removeEventListener('scroll', handlescroll);
        };
    }, []);

    return(
        <div>
            <div id="main-footer" className="text-dark py-3">
                <div className="container">
                    <div className="row">
                        {/* Column1 */}
                        <div className=" col-lg-3 col-md-6 col-sm-12 text-start">
                            <h6>John Doe</h6>
                            <ul className="list-unstyled">
                                <li>60 Rue Laure Diebold</li>
                                <li>69009 Lyon,France</li>
                                <li id='socials' className="d-flex gap-6 mt-2">
                                    {Socials.map((social, index) => (
                                        <a key={index} href={social.href} target="_blank" title='visiter les compte de réseaux sociaux' aria-label='liens vers les réseaux sociaux' rel="noopener noreferrer" className="text-dark fs-4 me-3">
                                            <i className={`bi ${social.icon}`}></i>
                                        </a>
                                    ))}
                                </li>
                            </ul>
                        </div>
                        {/* Column2 */}
                        <div className=" col-lg-3 col-md-6 col-sm-12 text-start">
                            <h6>Liens utiles</h6>
                            <ul className="list-unstyled">
                                {usefulLinks.map((link, index) => (
                                    <li key={index}>
                                        {link.icon} 
                                        <Link 
                                        to={link.href}
                                        className="text-dark text-decoration-none"
                                        onClick={() => { scrollToTop();   
                                        }}>
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/* Column3 */}
                        <div className=" col-lg-3 col-md-6 col-sm-12 text-start">
                            <h6>Mes dernières réalisations</h6>
                            <ul className="list-unstyled">
                                {MyRealizations.map((realization, index) => (
                                    <li key={index}>
                                        {realization.icon} 
                                        <Link 
                                        to={realization.href} 
                                        className="text-dark text-decoration-none"
                                        onClick={() => { scrollToTop();
                                        }}
                                        >{realization.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/* Column4 */}
                        <div className=" col-lg-3 col-md-6 col-sm-12 text-start">
                            <h5>Derniers articles</h5>
                            <ul className="list-unstyled">
                                {Review.map((review, index) => (
                                    <li key={index}>
                                        {review.icon} 
                                        <Link 
                                        to={review.href} 
                                        className="text-dark text-decoration-none"
                                        onClick={() => { scrollToTop();
                                        }}
                                        >{review.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            <div className="bg-dark text-light text-center py-2">
                <p>© Designed by John Doe</p>
                <button
                ref={scrollTopBtnRef}
                className='scroll-to-top-btn'
                onClick={scrollToTop}
                aria-label='Retour en haut de la page'
                title='Retour en haut'
                style={{display: 'none'}}
                >
                <i className="bi bi-chevron-up"></i>
                </button>
            </div>
        </div>
    );
}