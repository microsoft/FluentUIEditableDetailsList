import React from 'react';
import { render, screen } from '@testing-library/react';
import { App } from './App';

it('renders the editable grid example', () => {
  render(<App />);
  expect(screen.getByLabelText('Cell Edit')).toBeChecked();
  expect(screen.getByRole('grid')).toBeInTheDocument();
});
