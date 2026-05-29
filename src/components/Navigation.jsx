import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaCamera } from 'react-icons/fa';

const Navigation = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold text-white tracking-wide">
          <FaCamera className="me-2" size={24} />
          <span>FOTO DEPORTIVA</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="text-light text-uppercase fw-semibold mx-2">
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to="/eventos" className="text-light text-uppercase fw-semibold mx-2">
              Eventos
            </Nav.Link>
            
            <Nav.Link as={Link} to="/carrito" className="mx-2 position-relative d-flex align-items-center">
              <FaShoppingCart size={22} className="text-white" />
              <Badge bg="light" text="dark" pill className="position-absolute top-0 start-100 translate-middle border border-dark">
                0
              </Badge>
            </Nav.Link>
            
            <Nav.Link as={Link} to="/login" className="ms-3">
              <span className="btn btn-outline-light btn-sm text-uppercase fw-bold rounded-0 px-3">
                Fotógrafo
              </span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
