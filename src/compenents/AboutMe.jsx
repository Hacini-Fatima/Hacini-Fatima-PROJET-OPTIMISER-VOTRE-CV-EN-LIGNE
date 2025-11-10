
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image'
import AboutImg from '../compenents/img/john-doe-about.jpg';
import ProgressBar from 'react-bootstrap/ProgressBar';

export default function About () {
    // ProgressBar , Skills levels
    const skills = [
        { name: 'HTML5', level: 90, variant: 'danger' },
        { name: 'CSS3', level: 80, variant: 'info' },
        { name: 'JavaScript', level: 70, variant: 'warning' },
        { name: 'PHP', level: 60, variant: 'success' },
        { name: 'React', level: 50, variant: 'succes' }
    ];

    return(
        <section className='about-me container my-5'>
            <Container fluid className='p-3 p-md-5 rounded shadow'>
                <Row>
                    <Col sm={6}>
                        <div className='title-holder'>
                            <h1>À propos</h1>
                        </div>
                        <div className='border-bottom border-primary border-3 my-3'></div>
                        <div className='fs-5'>
                            <p>
                            Passionné par l'informatique et les nouvelles technologies, j'ai suivi une formation 
                            d'<strong>integrateur-développeur web</strong> au CEF. Au cours de cette formation, 
                            j'ai pu acquérir des bases solides pour travailler dans le domaine du <strong>développement web</strong>.
                            </p>
                            <p>
                                Basé à Lyon, je suis en recherche d'une alternance au sein d'une agenece digitale pour consolider ma formation de 
                                <strong> développeur web full stack</strong>.
                            </p>
                            <p>
                                J'accorde une attention particulière à la qualité du code que j'écris et je respecte les bonnes pratiques du web.
                            </p>
                        </div>
                    </Col>
                    <Col sm={6}>
                        <div>
                            <Image 
                            src={AboutImg} 
                            alt='about john doe' 
                            className='img-fluid'
                            width='100%'
                            />
                        </div>
                        <div>
                            <h2 className='title-holder'>Mes Compétences</h2>
                        </div>
                        {skills.map((skill, index) => (
                            <div 
                                key={index}
                                role="progressbar"
                                aria-label={`${skill.name} - ${skill.level}% complété`}
                                aria-valuenow={skill.level}
                                aria-valuemin="0"
                                aria-valuemax="100"
                                className='mt-3'
                            >
                                <p>{skill.name} {skill.level}%</p>
                                <ProgressBar 
                                    variant={skill.variant} 
                                    now={skill.level}
                                />
                            </div>
                        ))}
                    </Col>
                </Row>
            </Container>
        </section>
    )
}