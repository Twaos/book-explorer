// OpenLibrary API teenus - PARANDATUD PILTIDEGA
const SEARCH_URL = 'https://openlibrary.org/search.json'
const DETAILS_URL = 'https://openlibrary.org/works'

// Funktsioon pildi URLi saamiseks - mitu varuvarianti
const getBookCoverUrl = (coverId, size = 'M') => {
  if (!coverId) return null
  // OpenLibrary-l on mitu serverit - proovi neid
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

export const searchBooks = async (query, limit = 20) => {
  try {
    const response = await fetch(
      `${SEARCH_URL}?q=${encodeURIComponent(query)}&limit=${limit}`
    )
    
    if (!response.ok) {
      throw new Error(`HTTP viga! staatus: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (!data.docs || data.docs.length === 0) {
      return []
    }
    
    const books = data.docs.map(book => {
      // Proovi erinevaid pildi suurusi
      let coverUrl = null
      if (book.cover_i) {
        // Kõigepealt proovi keskmist suurust (M)
        coverUrl = getBookCoverUrl(book.cover_i, 'M')
      }
      
      return {
        id: book.key ? book.key.replace('/works/', '') : Math.random().toString(),
        title: book.title || 'Pealkiri puudub',
        authors: book.author_name ? book.author_name.join(', ') : 'Autor teadmata',
        year: book.first_publish_year || null,
        publisher: book.publisher ? book.publisher[0] : 'Teadmata',
        pages: book.number_of_pages_median || null,
        isbn: book.isbn ? book.isbn[0] : null,
        coverUrl: coverUrl, // Kui null, siis BookCard kasutab placeholderit
        coverId: book.cover_i || null
      }
    })
    
    return books
  } catch (error) {
    console.error('API päringu viga:', error)
    throw error
  }
}

export const getBookById = async (id) => {
  try {
    const response = await fetch(`${DETAILS_URL}/${id}.json`)
    
    if (!response.ok) {
      throw new Error(`HTTP viga! staatus: ${response.status}`)
    }
    
    const data = await response.json()
    
    let coverUrl = null
    if (data.covers && data.covers[0]) {
      // Detailvaates kasuta suurt pilti (L)
      coverUrl = getBookCoverUrl(data.covers[0], 'L')
    }
    
    return {
      id: id,
      title: data.title || 'Pealkiri puudub',
      authors: data.authors ? data.authors.map(a => a.name).join(', ') : 'Autor teadmata',
      description: typeof data.description === 'string' ? data.description : (data.description?.value || 'Kirjeldus puudub'),
      coverUrl: coverUrl,
      year: data.first_publish_date || null,
      publisher: data.publishers ? data.publishers[0] : 'Teadmata',
      pages: data.number_of_pages || null
    }
  } catch (error) {
    console.error('Detailandmete päringu viga:', error)
    throw error
  }
}