import { useState, useEffect } from 'react'
import { Container, Row, Col, Alert, Form, Spinner } from 'react-bootstrap'
import SearchBar from '../components/SearchBar'
import BookCard from '../components/BookCard'
import { searchBooks } from '../services/bookService'
import { useLocalStorage } from '../hooks/useLocalStorage'

/**
 * BooksPage - Raamatute otsingu lehekülg
 * 
 * Funktsioonid:
 * - Otsing (SearchBar komponendi kaudu)
 * - Filtreerimine nime järgi
 * - Sorteerimine (pealkiri või aasta)
 * - Lemmikutesse lisamine/eemaldamine
 * - Laadimisolek ja veateated
 */

const BooksPage = () => {
  const [books, setBooks] = useState([])  // Kõik otsingu tulemused
  const [loading, setLoading] = useState(false) // Laadimisolek
  const [error, setError] = useState(null) // Veateade
  const [filter, setFilter] = useState('') // Filtri tekst
  const [sortBy, setSortBy] = useState('title') // Sorteerimise kriteerium
  const [favorites, setFavorites] = useLocalStorage('favorites', []) // Lemmikud localStorage'st
  const [hasSearched, setHasSearched] = useState(false)// Kas on otsitud?

   /**
   * Lisab või eemaldab raamatu lemmikutest
   * @param {Object} book - raamatu objekt
   */

  const toggleFavorite = (book) => {
    if (!book || !book.id) return
    const exists = favorites.find(fav => fav.id === book.id)
    if (exists) {
      setFavorites(favorites.filter(fav => fav.id !== book.id))
    } else {
      setFavorites([...favorites, book])
    }
  }

  /**
   * Kontrollib, kas raamat on lemmikutes
   * @param {string} bookId - raamatu ID
   * @returns {boolean}
   */

  const isFavorite = (bookId) => {
    return favorites.some(fav => fav.id === bookId)
  }

  /**
   * Otsingufunktsioon
   * @param {string} query - otsingusõna
   */

  const handleSearch = async (query) => {
    setLoading(true)
    setError(null)
    setHasSearched(true)
    try {
      const results = await searchBooks(query)
      // Kindlasti massiiv
      if (Array.isArray(results)) {
        setBooks(results)
      } else {
        setBooks([])
      }
      if (results.length === 0) {
        setError('Tulemusi ei leitud. Proovi teistsugust otsingusõna.')
      }
    } catch (err) {
      setError('Raamatute laadimine ebaõnnestus. Palun proovi uuesti.')
      setBooks([])
    } finally {
      setLoading(false) // Peidab laadimisoleku
    }
  }

// Esimene laadimine - näita populaarsemaid

  useEffect(() => {
    handleSearch('harry potter')
  }, [])

  // Filtreerimine
  let filteredBooks = []
  if (Array.isArray(books) && books.length > 0) {
    filteredBooks = books.filter(book => {
      if (!filter) return true
      const title = book?.title?.toLowerCase() || ''
      const authors = book?.authors?.toLowerCase() || ''
      return title.includes(filter.toLowerCase()) || authors.includes(filter.toLowerCase())
    })
  }

  // Sorteerimine
  let sortedBooks = []
  if (Array.isArray(filteredBooks) && filteredBooks.length > 0) {
    sortedBooks = [...filteredBooks].sort((a, b) => {
      if (sortBy === 'title') {
        return (a?.title || '').localeCompare(b?.title || '')
      } else if (sortBy === 'year') {
        return (b?.year || 0) - (a?.year || 0)
      }
      return 0
    })
  }

  return (
    <Container className="py-4">
      <h2 className="mb-4">📚 Raamatute otsing</h2>
      
      <SearchBar onSearch={handleSearch} isLoading={loading} />

      {/* Filtreerimise ja sorteerimise valikud (näidatakse ainult siis, kui on tulemusi) */}
      {hasSearched && books.length > 0 && (
        <Row className="mb-4 g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Filtreeri nime järgi</Form.Label>
              <Form.Control
                type="text"
                placeholder="Filtreeri..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Sorteeri</Form.Label>
              <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="title">Sorteerib pealkirja järgi (A-Z)</option>
                <option value="year">Sorteerib ilmumisaasta järgi (uusim ees)</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      )}
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-2">Laadin raamatuid...</p>
        </div>
      )}
      
      {!loading && !error && hasSearched && books.length === 0 && (
        <Alert variant="warning">Raamatuid ei leitud. Proovi teist otsingusõna!</Alert>
      )}
      
      {!loading && !error && !hasSearched && (
        <Alert variant="secondary">Otsi raamatuid ülaloleva otsingukasti abil!</Alert>
      )}
      
      <Row className="g-4">
        {sortedBooks.map((book) => (
          <Col key={book.id || Math.random().toString()} xs={12} sm={6} md={4} lg={3}>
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

export default BooksPage