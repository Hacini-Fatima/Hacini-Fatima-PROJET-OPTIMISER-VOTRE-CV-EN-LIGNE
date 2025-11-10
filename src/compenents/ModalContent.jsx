import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import "./css/modal.css";

function Example() {
  const fullscreen = [true, 'sm-down', 'md-down', 'lg-down', 'xl-down', 'xxl-down'];

  const [show, setShow] = useState(true);
  const [user, setUser] = useState(null);

  const getUser = async () => {
        try {
            const response = await fetch("https://api.github.com/users/github-john-doe");
            const json = await response.json();
            setUser(json);
        } catch (error) {
            console.error("Error lors de la récupération des données:", error);
        }
    };

    useEffect(() => {
        getUser();
    }, [])

    if (!user) {
        return null;
    }


  return (
    <div>
      <Modal show={show} fullscreen={fullscreen} onHide={() => setShow(false)}>
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body className='modal-body'>
            <div key={user.id} className="centered-content">
                <div>
                    <h1>GitHub user</h1>
                </div>
                <div>
                    <h2>{user.name}</h2>
                </div>
                <div>
                    <img src={user.avatar_url} alt={`Avatar de ${user.name || user.login}`} className="avatar"/>
                </div>
                <div>
                    <p>{user.bio}</p>
                </div>
                <div>
                    <span>{user.followers} Abonnés</span> <br />
                </div>
                <div>
                    <span>{user.following} Abonnements</span> 
                </div>
                <div>
                    <span>Crée le : {user.created_at}</span>
                </div>
                <div>
                    <span>Modifié le : {user.updated_at}</span>
                </div>
                <div>
                    <p>  URL repositories :
                        <a href={user.html_url} target="_blank" rel="noopener noreferrer">
                            https://api.github.com/users/github-john-doe
                        </a>
                    </p>
                </div>
            </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Example;