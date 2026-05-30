import { Container, Row, Col, Card, Button, ListGroup, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTrash, FaLock } from 'react-icons/fa';

const Cart = () => {
  // Simulando carrito de compras
  const cartItems = [
    {
      id: 'photo-1',
      title: 'Final Apertura - Jugadora 10',
      price: 1500,
      url: 'https://images.unsplash.com/photo-1577471488278-16eec37ff0d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 'photo-2',
      title: 'Final Apertura - Festejo',
      price: 1500,
      url: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
    }
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <Container className="py-5">
      <h2 className="fw-bold text-uppercase mb-4">Tu Carrito</h2>

      <Row className="g-4">
        {/* Lista de Productos */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm rounded-0 mb-4">
            <ListGroup variant="flush">
              {cartItems.map((item) => (
                <ListGroup.Item key={item.id} className="p-4">
                  <Row className="align-items-center">
                    <Col xs={3} md={2}>
                      <Image src={item.url} fluid className="rounded-0 border" />
                    </Col>
                    <Col xs={6} md={7}>
                      <h6 className="fw-bold mb-1">{item.title}</h6>
                      <p className="text-muted small mb-0">Descarga Digital en Alta Resolución (Sin Marca de Agua)</p>
                    </Col>
                    <Col xs={3} md={3} className="text-end">
                      <div className="fw-bold mb-2">${item.price}</div>
                      <Button variant="outline-danger" size="sm" className="rounded-0">
                        <FaTrash />
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>

        {/* Resumen de Compra */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm rounded-0 bg-light">
            <Card.Body className="p-4">
              <h5 className="fw-bold text-uppercase border-bottom pb-3 mb-4">Resumen de Compra</h5>
              
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Subtotal ({cartItems.length} items)</span>
                <span className="fw-semibold">${total}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-4 border-top pt-3">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5">${total}</span>
              </div>

              <Button variant="dark" size="lg" className="w-100 rounded-0 fw-bold text-uppercase mb-3 d-flex align-items-center justify-content-center">
                <FaLock className="me-2" size={16} /> Ir a Pagar
              </Button>
              
              <div className="text-center text-muted small">
                Pagos seguros a través de MercadoPago. Recibirás un enlace para descargar tus fotos inmediatamente después del pago.
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
