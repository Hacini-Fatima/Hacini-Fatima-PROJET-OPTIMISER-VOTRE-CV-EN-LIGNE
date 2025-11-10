import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import ImgHeader from './img/banner.jpg'
import ImgBlog1 from './img/blog/coder.jpg';
import ImgBlog2 from './img/blog/croissance.jpg';
import ImgBlog3 from './img/blog/google.jpg';
import ImgBlog4 from './img/blog/screens.jpg';
import ImgBlog5 from './img/blog/seo.jpg';
import ImgBlog6 from './img/blog/technos.png';

export default function Blog(){
    // Données des cartes de blog
    const cards = [
        {
            imgSrc: ImgBlog1,
            title: "Coder son site en HTML/CSS",
            description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
            date: "Publié le 22 août 2022",

        },
        {
            imgSrc: ImgBlog2,
            title: "Vendre ses produits sur le web",
            description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
            date: "Publié le 22 août 2022",
        },
        {
            imgSrc: ImgBlog3,
            title: "Se positionner sur Google",
            description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
            date: "Publié le 1 août 2022",
        },
        {
            imgSrc: ImgBlog4,
            title: "Coder en responsive design",
            description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
            date: "Publié le 31 juillet 2022",

        },
        {
            imgSrc: ImgBlog5,
            title: "Techniques de reférencement",
            description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
            date: "Publié le 30 juillet 2022",
        },
        {
            imgSrc: ImgBlog6,
            title: "Apprendre à coder",
            description: "Réalisation d'un site vitrine pour un praticien de bien-être.",
            date: "Publié le 12 juillet 2022",
        },
    ];

    return(
        <section className="blog-section bg-light">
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
                <h2>BLOG</h2>
                <div className="subtitle">Retrouver ici quelques articles sur le développement web.</div>
                <div className="border-bottom border-primary border-3 w-25 mx-auto py-2"></div>
            </div>
            {/* Cartes de réalisation */}
            <Row xs={1} md={2} lg={3} className="g-4 p-4 mb-5">
                {cards.map((cards, index) => (
                    <Col key={index}>
                    <Card>
                        <Card.Img variant="top" src={cards.imgSrc} alt='derniers articles en developpement'/>
                        <Card.Body>
                        <Card.Title><h3>{cards.title}</h3></Card.Title>
                        <Card.Text>
                            {cards.description}
                        </Card.Text>
                        <button class="btn btn-primary" type="submit">Lire la suite</button>
                        </Card.Body>
                        <Card.Footer>
                            {<small className="text-muted">{cards.date}</small>}
                        </Card.Footer>
                    </Card>
                    </Col>
                ))}
            </Row>
        </section>
    );
}