import { Container } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container className="text-center">
        <h5 className="text-uppercase fw-bold mb-3 tracking-wide">Foto Deportiva</h5>
        <p className="text-muted small mb-3">
          Capturando los mejores momentos del handball. Encuentra tu foto, cómprala y descárgala en alta calidad.
        </p>
        <div className="d-flex justify-content-center gap-3 mb-3">
          <a href="#" className="text-light fs-4"><FaInstagram /></a>
          <a href="#" className="text-light fs-4"><FaFacebook /></a>
          <a href="#" className="text-light fs-4"><FaTwitter /></a>
        </div>
        <div className="text-muted small">
          &copy; {new Date().getFullYear()} Foto Deportiva. Todos los derechos reservados.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
