import { Container, Row, Col, Alert } from 'react-bootstrap'
import BookCard from '../components/BookCard'
import { useLocalStorage } from '../hooks/useLocalStorage'

const FavoritesPage = () => {
  const [favorites, setFavorites] = useLocalStorage('favorites', [])

  const toggleFavorite = (book) => {
    setFavorites(favorites.filter(fav => fav.id !== book.id))
  }

  const isFavorite = (bookId) => {
    return favorites.some(fav => fav.id === bookId)
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">❤️ Minu lemmikraamatud</h2>
      
      {favorites.length === 0 && (
        <Alert variant="info">
          Sul pole veel ühtegi lemmikraamatut. Mine otsi raamatuid ja lisa neid lemmikutesse!
        </Alert>
      )}
      
      <Row className="g-4">
        {favorites.map((book) => (
          <Col key={book.id} xs={12} sm={6} md={4} lg={3}>
            <BookCard
              book={book}
              isFavorite={isFavorite(book.id)}
              onToggleFavorite={toggleFavorite}
            />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default FavoritesPage