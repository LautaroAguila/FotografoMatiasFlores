import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-dark text-white text-center py-5 hero-section d-flex align-items-center justify-content-center" style={{ minHeight: '60vh', background: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1542385151-efd9000785a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80") center/cover' }}>
        <Container>
          <h1 className="display-3 fw-bold mb-4 tracking-wide text-uppercase">Revive la Pasión</h1>
          <p className="lead mb-5 mx-auto text-light" style={{ maxWidth: '600px' }}>
            Las mejores capturas profesionales de tus partidos de handball. Busca tu evento, encuentra tu foto y llévatela en alta resolución sin marcas de agua.
          </p>
          <Button as={Link} to="/eventos" variant="light" size="lg" className="px-5 py-3 fw-bold text-uppercase rounded-0 shadow">
            Ver Eventos
          </Button>
        </Container>
      </div>

      {/* Featured Events Section */}
      <Container className="py-5 my-4">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-uppercase">Últimos Torneos</h2>
          <div className="bg-dark mx-auto mt-2" style={{ height: '4px', width: '60px' }}></div>
        </div>

        <Row className="g-4">
          {/* Mock Event 1 */}
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm rounded-0">
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1577471488278-16eec37ff0d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-0" style={{ height: '250px', objectFit: 'cover' }} />
              <Card.Body className="bg-light">
                <Card.Subtitle className="mb-2 text-muted small fw-bold">12 NOV 2026</Card.Subtitle>
                <Card.Title className="fw-bold fs-5 text-uppercase">Final Apertura - Liga Femenina</Card.Title>
                <Card.Text className="text-secondary small">
                  Equipo A vs Equipo B. Más de 200 fotos disponibles de la gran final.
                </Card.Text>
                <Button as={Link} to="/galeria/1" variant="outline-dark" className="w-100 rounded-0 fw-semibold mt-2">VER GALERÍA</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Mock Event 2 */}
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm rounded-0">
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1542385151-efd9000785a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-0" style={{ height: '250px', objectFit: 'cover' }} />
              <Card.Body className="bg-light">
                <Card.Subtitle className="mb-2 text-muted small fw-bold">05 NOV 2026</Card.Subtitle>
                <Card.Title className="fw-bold fs-5 text-uppercase">Semifinal - Torneo Nacional</Card.Title>
                <Card.Text className="text-secondary small">
                  Club Centro vs Deportivo Norte. Encuentra tus mejores atajadas y lanzamientos.
                </Card.Text>
                <Button as={Link} to="/galeria/2" variant="outline-dark" className="w-100 rounded-0 fw-semibold mt-2">VER GALERÍA</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Mock Event 3 */}
          <Col md={4}>
            <Card className="h-100 border-0 shadow-sm rounded-0">
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1574629810360-7efbb1925713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-0" style={{ height: '250px', objectFit: 'cover' }} />
              <Card.Body className="bg-light">
                <Card.Subtitle className="mb-2 text-muted small fw-bold">28 OCT 2026</Card.Subtitle>
                <Card.Title className="fw-bold fs-5 text-uppercase">Fase de Grupos - Interclubes</Card.Title>
                <Card.Text className="text-secondary small">
                  Jornada completa de partidos de la categoría mayor.
                </Card.Text>
                <Button as={Link} to="/galeria/3" variant="outline-dark" className="w-100 rounded-0 fw-semibold mt-2">VER GALERÍA</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
