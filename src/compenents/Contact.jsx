import './css/contact.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';

export default function Contact(){

    const iconsContact = {
        adresse: "bi-geo-alt-fill",
        phone: "bi-phone text-dark",
    }
    

    const details = [
    {
            adresse: " 40 Rue Laure Diebold 69009 Lyon,France",
            phone: " 06 20 30 40 50",
        },
    ];

    return(
        <div id='contact-me' className="contact-section bg-light p-5">
            <div  className="bg-white p-4 m-4">
                <div className='text-center '>
                    <h2>ME CONTACTER</h2>
                    <div>Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact.</div>
                    <div className="border-bottom border-primary border-3 w-25 mx-auto py-2"></div>
                </div>
                <Container fluid className='p-3 p-md-5'>
                    <Row>
                        <Col sm={6}>
                            <div className='title-holder'>
                                <h3>Formulaire de contact</h3>
                            </div>
                            <div className='border-bottom border-primary border-2 my-3'></div>
                            <div>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Control size='sm' type="name" placeholder="Votre nom" />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Control size='sm' type="email" placeholder="Votre adresse email" />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Control size='sm' type="phone" placeholder="Votre numéro de téléphone" />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Control size='sm' type="subject" placeholder="Sujet" />
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                    <Form.Control size='sm' as="textarea" placeholder="Votre message" rows={3} />
                                </Form.Group>
                                <div className="text-center">
                                    <button type="submit" className="btn btn-primary ">Envoyer</button>
                                </div>
                                
                            </div>
                        </Col>
                        <Col sm={6}>
                            <div className='title-holder'>
                                <h3>Mes coordonnées</h3>
                            </div>
                            <div className='border-bottom border-primary border-2 my-3'></div>
                            <div>
                                {details.map((detail, index) => (
                                    <div key={index}>
                                        {detail.adresse && (
                                            <p>
                                                <i className={`bi ${iconsContact.adresse}`}></i> {detail.adresse}
                                            </p>
                                        )}
                                        {detail.phone && (
                                            <p><i className={`bi ${iconsContact.phone}`}></i> {detail.phone}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="iframe-wrapper">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.891234123456!2d4.796404!3d45.7786657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1234567890"
                                    width="100%"
                                    height="200"
                                    style={{border:0}}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Localisation : 40 Rue Laure Diebold, 69009 Lyon"
                                    >
                                </iframe>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>    
        </div>
    )
}