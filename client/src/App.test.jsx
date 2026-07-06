import React from 'react'
import { render, screen } from '@testing-library/react'
import App from './App'

test('renders title', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /POS Restaurant/i })).toBeTruthy()
})
