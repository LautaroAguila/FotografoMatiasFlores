import { Container, Row, Col, Card, Button, Form, InputGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaCamera } from 'react-icons/fa';

const EventsList = () => {
  // Simulando datos de eventos (Mock Data)
  const events = [
    {
      id: 1,
      title: 'Final Apertura - Liga Femenina',
      date: '12 NOV 2026',
      location: 'Polideportivo Municipal',
      teams: 'Equipo A vs Equipo B',
      image: 'https://images.unsplash.com/photo-1577471488278-16eec37ff0d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      photoCount: 245
    },
    {
      id: 2,
      title: 'Semifinal - Torneo Nacional',
      date: '05 NOV 2026',
      location: 'Estadio Central',
      teams: 'Club Centro vs Deportivo Norte',
      image: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      photoCount: 180
    },
    {
      id: 3,
      title: 'Fase de Grupos - Interclubes',
      date: '28 OCT 2026',
      location: 'Club Social',
      teams: 'Múltiples Equipos',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbb1925713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      photoCount: 520
    },
    {
      id: 4,
      title: 'Amistoso Pretemporada',
      date: '15 OCT 2026',
      location: 'Polideportivo Sur',
      teams: 'Club Sur vs Invitados',
      image: 'https://images.unsplash.com/photo-1526676537331-705afa1935e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      photoCount: 110
    }
  ];

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-end mb-4 border-bottom pb-3">
        <div>
          <h2 className="fw-bold text-uppercase mb-0">Eventos Disponibles</h2>
          <p className="text-muted mb-0">Encuentra tu partido y busca tus fotos</p>
        </div>
      </div>

      {/* Buscador y Filtros */}
      <Row className="mb-5">
        <Col md={6}>
          <InputGroup className="shadow-sm">
            <InputGroup.Text className="bg-white border-end-0">
              <FaSearch className="text-muted" />
            </InputGroup.Text>
            <Form.Control 
              placeholder="Buscar por equipo, torneo o fecha..." 
              className="border-start-0 rounded-end bg-white border"
            />
          </InputGroup>
        </Col>
      </Row>

      {/* Grilla de Eventos */}
      <Row className="g-4">
        {events.map(event => (
          <Col md={6} lg={4} key={event.id}>
            <Card className="h-100 border-0 shadow-sm rounded-0">
              <div className="position-relative">
                <Card.Img variant="top" src={event.image} className="rounded-0" style={{ height: '220px', objectFit: 'cover' }} />
                <div className="position-absolute bottom-0 end-0 bg-dark text-white px-2 py-1 m-2 small fw-bold shadow">
                  <FaCamera className="me-1"/> {event.photoCount} Fotos
                </div>
              </div>
              <Card.Body className="bg-light d-flex flex-column">
                <Card.Subtitle className="mb-2 text-muted small fw-bold d-flex align-items-center">
                  <FaCalendarAlt className="me-2" /> {event.date}
                </Card.Subtitle>
                <Card.Title className="fw-bold fs-5 text-uppercase">{event.title}</Card.Title>
                <div className="text-secondary small mb-3 flex-grow-1">
                  <div className="mb-1"><FaMapMarkerAlt className="me-1"/> {event.location}</div>
                  <div><strong>Equipos:</strong> {event.teams}</div>
                </div>
                <Button as={Link} to={`/galeria/${event.id}`} variant="dark" className="w-100 rounded-0 fw-semibold text-uppercase">
                  Ver Galería
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default EventsList;
