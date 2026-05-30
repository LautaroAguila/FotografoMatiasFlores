import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';

const Gallery = () => {
  const { eventId } = useParams();

  // Fotos de prueba (Mock Data)
  const photos = Array.from({ length: 12 }).map((_, index) => ({
    id: `photo-${index}`,
    url: `https://images.unsplash.com/photo-1577471488278-16eec37ff0d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80&sig=${index}`,
    price: 1500 // Precio en pesos/moneda local
  }));

  return (
    <Container className="py-5">
      <div className="mb-4">
        <Button as={Link} to="/eventos" variant="link" className="text-dark text-decoration-none p-0 d-flex align-items-center fw-bold mb-3">
          <FaArrowLeft className="me-2" /> Volver a Eventos
        </Button>
        <h2 className="fw-bold text-uppercase mb-1">Final Apertura - Liga Femenina</h2>
        <p className="text-muted">Mostrando {photos.length} fotografías del partido</p>
      </div>

      <Row className="g-4">
        {photos.map((photo) => (
          <Col md={4} lg={3} key={photo.id}>
            <Card className="border-0 shadow-sm rounded-0">
              <div className="watermarked-container w-100 bg-light" style={{ height: '250px' }}>
                <Card.Img 
                  variant="top" 
                  src={photo.url} 
                  className="rounded-0 w-100 h-100" 
                  style={{ objectFit: 'cover' }} 
                />
                {/* Esta es la marca de agua simulada con CSS */}
                <div className="watermark-overlay">
                  MUESTRA
                </div>
              </div>
              <Card.Body className="bg-white d-flex justify-content-between align-items-center p-3 border border-top-0">
                <div className="fw-bold fs-5">${photo.price}</div>
                <Button variant="dark" size="sm" className="rounded-0 px-3 fw-semibold text-uppercase d-flex align-items-center">
                  <FaShoppingCart className="me-2" /> Añadir
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Gallery;
