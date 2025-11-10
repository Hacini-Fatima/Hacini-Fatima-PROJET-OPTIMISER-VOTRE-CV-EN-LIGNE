import {Link} from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './css/navbar.css';



function NavbarComp() {
  return (
    <div>
      <Navbar expand="lg" variant='dark' className="body-tertiary fixed-top px-5" bg='dark'>
        <Container>
          <Navbar.Brand href="/" >JOHN DOE</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="ms-auto text-uppercase">
              <Nav.Link as={Link} to={"/"} className='hover-transparent'>Accueil</Nav.Link>
              <Nav.Link as={Link} to={"/services"} className='hover-transparent'>Services</Nav.Link>
              <Nav.Link as={Link} to={"/realisations"} className='hover-transparent'>Réalisations</Nav.Link>
              <Nav.Link as={Link} to={"/blog"} className='hover-transparent'>Blog</Nav.Link>
              <Nav.Link as={Link} to={"/contact"} className='hover-transparent'>Me contacter</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>

  );
}

export default NavbarComp;