// src/components/BookCard.jsx
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import PlaceholderImage from './PlaceholderImage'; // lisa see import

const BookCard = ({ book, isFavorite, onToggleFavorite }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  
  if (!book) return null;
  
  const title = book.title || 'Pealkirjata';
  const authors = book.authors || 'Autor teadmata';
  const coverUrl = book.coverUrl;
  const hasCover = coverUrl && !imgError;
  
  return (
    <Card className="h-100 shadow-sm">
      <div style={{ position: 'relative', height: '200px', backgroundColor: '#f8f9fa' }}>
        {imgLoading && hasCover && (
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="spinner-border text-secondary" role="status">
              <span className="visually-hidden">Laadin...</span>
            </div>
          </div>
        )}
        {hasCover ? (
          <Card.Img
            variant="top"
            src={coverUrl}
            alt={title}
            style={{
              height: '200px',
              objectFit: 'contain',
              padding: '1rem',
              display: imgLoading ? 'none' : 'block'
            }}
            onLoad={() => setImgLoading(false)}
            onError={() => {
              setImgError(true);
              setImgLoading(false);
            }}
          />
        ) : (
          <div className="h-100 d-flex align-items-center justify-content-center">
            <PlaceholderImage title={title} width={128} height={180} />
          </div>
        )}
      </div>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6">{title.substring(0, 50)}</Card.Title>
        <Card.Text className="text-muted small">{authors}</Card.Text>
        <div className="mt-auto d-flex gap-2">
          <Button
            as={Link}
            to={`/books/${encodeURIComponent(book.id)}`}
            variant="primary"
            size="sm"
          >
            Vaata detailsemalt
          </Button>
          <Button
            variant={isFavorite ? "danger" : "outline-danger"}
            size="sm"
            onClick={() => onToggleFavorite(book)}
          >
            {isFavorite ? '❤️' : '🤍'}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default BookCard;