import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Names currently shown in the produce list
const shownNames = (container) =>
  Array.from(container.querySelectorAll('.filter-list > ul > li')).map(li => li.textContent);

test('HelloWorld renders its text', () => {
  render(<App />);
  expect(screen.getByText('Hello World!')).toBeInTheDocument();
});

test('Counter starts at 5 and increments on click', () => {
  render(<App />);
  expect(screen.getByText('5')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Increment'));
  expect(screen.getByText('6')).toBeInTheDocument();
});

test('FilteredList shows all six items with an empty search and All', () => {
  const { container } = render(<App />);
  expect(shownNames(container)).toEqual(['Apple', 'Banana', 'Carrot', 'Broccoli', 'Orange', 'Spinach']);
});

test('Search and type filters work together', () => {
  const { container } = render(<App />);
  fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'an' } });
  expect(shownNames(container)).toEqual(['Banana', 'Orange']);

  fireEvent.click(screen.getByText('Fruit'));
  expect(shownNames(container)).toEqual(['Banana', 'Orange']);

  fireEvent.click(screen.getByText('Vegetables'));
  expect(shownNames(container)).toEqual([]);

  fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: '' } });
  expect(shownNames(container)).toEqual(['Carrot', 'Broccoli', 'Spinach']);

  fireEvent.click(screen.getByText('All'));
  expect(shownNames(container)).toHaveLength(6);
});
