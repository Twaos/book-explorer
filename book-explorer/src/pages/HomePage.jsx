import { Container, Row, Col, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="text-center shadow">
            <Card.Body>
              <h1>📖 Tere tulemast Raamatuotsingusse!</h1>
              <p className="lead mt-3">
                Otsi üle 40 miljoni raamatu OpenLibrary kogust.
              </p>
              <hr />
              <h5>Funktsioonid:</h5>
              <ul className="list-unstyled">
                <li>✓ Otsi raamatuid pealkirja või autori järgi</li>
                <li>✓ Sorteeri tulemusi</li>
                <li>✓ Filtreeri nime järgi</li>
                <li>✓ Lisa lemmikutesse (salvestub brauserisse)</li>
                <li>✓ Vaata detailset teavet iga raamatu kohta</li>
              </ul>
              <Link to="/books" className="btn btn-primary btn-lg mt-3">
                Alusta otsimist →
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default HomePage