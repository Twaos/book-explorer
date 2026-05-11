import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap'
import { getBookById } from '../services/bookService'
import { useLocalStorage } from '../hooks/useLocalStorage'

const BookDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true)
        const data = await getBookById(decodeURIComponent(id))
        setBook(data)
        setError(null)
      } catch (err) {
        setError('Raamatu andmete laadimine ebaõnnestus.')
      } finally {
        setLoading(false)
      }
    }
    
    fetchBook()
  }, [id])

  const isFavorite = favorites.some(fav => fav.id === decodeURIComponent(id))
  
  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.id !== decodeURIComponent(id)))
    } else if (book) {
      setFavorites([...favorites, book])
    }
  }

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Laadin raamatu andmeid...</p>
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
        <Button onClick={() => navigate('/books')}>Tagasi otsingusse</Button>
      </Container>
    )
  }

  if (!book) return null

  return (
    <Container className="py-4">
      <Button variant="secondary" onClick={() => navigate(-1)} className="mb-4">
        ← Tagasi
      </Button>
      
      <Row>
        <Col md={4}>
          <Card className="shadow">
            <Card.Img 
              variant="top" 
              src={book.coverUrl || 'https://via.placeholder.com/300x400?text=No+Cover'} 
              alt={book.title}
            />
            <Card.Body>
              <Button 
                variant={isFavorite ? "danger" : "outline-danger"} 
                onClick={toggleFavorite}
                className="w-100"
              >
                {isFavorite ? '❤️ Eemalda lemmikutest' : '🤍 Lisa lemmikutesse'}
              </Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={8}>
          <h2>{book.title}</h2>
          <h5 className="text-muted">{book.authors}</h5>
          
          <Row className="mt-4">
            <Col sm={6}>
              <p><strong>📅 Ilmumisaasta:</strong> {book.year || 'Teadmata'}</p>
              <p><strong>🏢 Kirjastus:</strong> {book.publisher || 'Teadmata'}</p>
            </Col>
            <Col sm={6}>
              <p><strong>📄 Lehekülgi:</strong> {book.pages || 'Teadmata'}</p>
              <p><strong>📚 ISBN:</strong> {book.isbn || 'Teadmata'}</p>
            </Col>
          </Row>
          
          <Card className="mt-3">
            <Card.Body>
              <h5>📖 Kirjeldus</h5>
              <p className="mt-2">{book.description || 'Kirjeldus puudub.'}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default BookDetailPage