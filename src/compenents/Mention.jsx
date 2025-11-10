

import Accordion from 'react-bootstrap/Accordion';

export default function Mention() {
    // Utilisation de useState pour gérer l'état
    const contactDetails = [{
        icons: [
            "bi bi-geo-alt-fill",
            "bi bi-phone text-dark",
            "bi bi-envelope-fill text-dark",
            "bi bi-globe text-dark",
        ]
    }];

    const accordionData = [
        {
            type: "editeur du site",
            title: "John Doe",
            adresse: " 40 Rue Laure Diebold 69009 Lyon,France",
            phone: " 06 20 30 40 50",
            mail: " john.doe@gmail.com",
            icon: contactDetails[0].icons[3],
        },
        {
            type: "Hébergeur",
            title: "Always Data",
            adresse: " 91 rue du Faubourg Saint Honoré 75008 Paris",
            siteweb: " wwww.alwyasdata.com",
            icon: contactDetails[0].icons[3],
        },
        {
            type: "Crédits",
            title: "Crédits",
            description: "Site développé par Fatima Hitache, étudiante du CEF",
            source: "Les images libres de droit sont issues du site ",
        }
    ];

    return (
        <section className="mention-section p-5 bg-light">
            <div className="text-center p-4">
                <h2>MENTIONS LÉGALES</h2>
                <div className="subtitle">Retrouvez ici les mentions légales de notre site.</div>
                <div className="border-bottom border-primary border-3 w-25 mx-auto py-2"></div>
            </div>
            <Accordion>
                {accordionData.map((item, index) => (
                    <Accordion.Item eventKey={index} key={index}>
                        <Accordion.Header>{item.type}</Accordion.Header>
                        <Accordion.Body>
                            <h3 className='py-3'>{item.title}</h3>
                            
                            {item.description && <p>{item.description}</p>}
                            {item.source && <p>{item.source}<a href="https://pixabay.com">Pixabay</a></p>}
                            {item.adresse && (
                                <p><i className={contactDetails[0].icons[0]}></i> {item.adresse}</p>
                            )}
                            {item.phone && (
                                <p>
                                    <a href={`tel:${item.phone}`}>
                                        <i className={contactDetails[0].icons[1]}></i> {item.phone}
                                    </a>
                                </p>
                            )}
                            {item.mail && (
                                <p>
                                    <a href={`mailto:${item.mail}`}>
                                        <i className={contactDetails[0].icons[2]}></i> {item.mail}
                                    </a>
                                </p>
                            )}
                            {item.siteweb && (
                                <p>
                                    <a href='https://www.alwaysdata.com/' target="_blank" rel="noopener noreferrer">
                                        <i className={contactDetails[0].icons[3]}></i>{item.siteweb}
                                    </a>
                                </p>
                            )}
                        </Accordion.Body>
                    </Accordion.Item>
                ))}
            </Accordion>
        </section>
    );
}