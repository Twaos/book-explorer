import { useState } from 'react'
import { Form, Button, InputGroup } from 'react-bootstrap'

const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Otsi raamatuid... (nt. 'Harry Potter', 'Lord of the Rings')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
        />
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isLoading ? 'Otsib...' : 'Otsi'}
        </Button>
      </InputGroup>
    </Form>
  )
}

export default SearchBar