
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import ImgHeader from './img/banner.jpg'
import img1 from './img/portfolio/fresh-food.jpg';
import img2 from './img/portfolio/restaurant-japonais.jpg';
import img3 from './img/portfolio/espace-bien-etre.jpg';


export default function Realisations () {
    // Données des cartes de réalisation
    const cards = [
        {
            imgSrc: img1,
            title: "Fresh Food",
            description: "Réalisation d'un site avec commande en ligne.",
            footer: "Site réalisé avec PHP et MySQL",

        },
        {
            imgSrc: img2,
            title: "Restaurant Akira",
            description: "Réalisation d'un site vitrine.",
            footer: "Site réalisé avec WordPress",
        },
        {
            imgSrc: img3,
            title: "Espace bien-être",
            description: "Réalisation d'un site vitrine pour un praticien de bien-être.",
            footer: "Site réalisé avec HTML, CSS",
        },
    ];

    return(
        <section id="realisations" className="realisation-section bg-light">
            <div fluid className="p-0">
                <img src={ImgHeader} alt="blog de john doe" className="w-100" style={{
                    height: 'auto',
                    minHeight: '250px',
                    maxHeight: '70vh',
                    objectFit: 'cover',
                    objectPosition: 'center'
                }}/>
            </div>
            <div className="text-center p-4">
                <h2>PORTFOLIO</h2>
                <div>Voici quelques exemples de mes réalisations.</div>
                <div className="border-bottom border-primary border-3 w-25 mx-auto py-2"></div>
            </div>
            {/* Cartes de réalisation */}
            <Row xs={1} md={2} lg={3} className="g-4 p-4 mb-5">
                {cards.map((cards, index) => (
                    <Col key={index}>
                    <Card className='text-center'>
                        <Card.Img variant="top" src={cards.imgSrc} alt='les sites vitrines réalisés avec HTML/CSS/JAVASCRIPT/MYSQL/WordPress'/>
                        <Card.Body>
                        <Card.Title>{cards.title}</Card.Title>
                        <Card.Text>
                            {cards.description}
                        </Card.Text>
                        <button type="button" className="btn btn-outline-primary">Voir</button>
                        </Card.Body>
                        <Card.Footer>
                            {<small className="text-muted">{cards.footer}</small>}
                        </Card.Footer>
                    </Card>
                    </Col>
                ))}
            </Row>
        </section>
    );
}