import { useState, useEffect } from 'react'

/**
 * Custom React hook localStorage andmete haldamiseks
 * 
 * @param {string} key - localStorage võtme nimi
 * @param {any} initialValue - algväärtus, kui localStorage on tühi
 * @returns {Array} - [väärtus, setter funktsioon]
 * 
 * @example
 * const [favorites, setFavorites] = useLocalStorage('favorites', [])
 */

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  // Salvestab muutused localStorage'i iga kord, kui väärtus muutub
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error(error)
    }
  }, [key, storedValue]) // UseEffect käivitub, kui key või storedValue muutub

  return [storedValue, setStoredValue]
}