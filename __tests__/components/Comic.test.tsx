import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ComicComponent from '@/app/components/Comic/Comic';

const mockComic = {
  id: 100213,
  title: 'Hulk Vs. Thor: Banner Of War (Trade Paperback)',
  issueNumber: 0,
  publishDate: '2022-10-19T00:00:00-0400',
  creators: [
    {
      resourceURI: 'http://gateway.marvel.com/v1/public/creators/12712',
      name: 'Donny Cates',
      role: 'writer',
    },
    {
      resourceURI: 'http://gateway.marvel.com/v1/public/creators/14285',
      name: 'Martin Coccolo',
      role: 'penciller',
    },
    {
      resourceURI: 'http://gateway.marvel.com/v1/public/creators/4430',
      name: 'Jeff Youngquist',
      role: 'editor',
    },
  ],
  thumbnail: 'http://i.annihil.us/u/prod/marvel/i/mg/9/b0/634d57a98bda4.jpg',
};

const mockComicWithIssue = {
  ...mockComic,
  id: 95773,
  title: 'Avengers Forever (2021) #8',
  issueNumber: 8,
  publishDate: '2022-08-24T00:00:00-0400',
};

describe('Comic Component', () => {
  it('renders the comic card without crashing', () => {
    render(<ComicComponent comic={mockComic} />);
    expect(screen.getByRole('button', { name: /view/i })).toBeInTheDocument();
  });

  it('renders the comic title correctly', () => {
    render(<ComicComponent comic={mockComic} />);
    expect(screen.getByText('Hulk Vs. Thor: Banner Of War (Trade Paperback)')).toBeInTheDocument();
  });

  it('does not render issue number when issueNumber is 0', () => {
    render(<ComicComponent comic={mockComic} />);
    expect(screen.queryByText(/Issue #0/)).not.toBeInTheDocument();
  });

  it('renders issue number when issueNumber is greater than 0', () => {
    render(<ComicComponent comic={mockComicWithIssue} />);
    expect(screen.getByText('Issue #8')).toBeInTheDocument();
  });

  it('renders the publish date in correct format', () => {
    render(<ComicComponent comic={mockComic} />);
    expect(screen.getByText('October 19, 2022')).toBeInTheDocument();
  });

  it('renders all creator names with their roles', () => {
    render(<ComicComponent comic={mockComic} />);
    
    expect(screen.getByText('Donny Cates')).toBeInTheDocument();
    expect(screen.getByText('Martin Coccolo')).toBeInTheDocument();
    expect(screen.getByText('Jeff Youngquist')).toBeInTheDocument();
  });

  it('renders creator roles correctly', () => {
    render(<ComicComponent comic={mockComic} />);
    
    expect(screen.getByText(/writer:/i)).toBeInTheDocument();
    expect(screen.getByText(/penciller:/i)).toBeInTheDocument();
    expect(screen.getByText(/editor:/i)).toBeInTheDocument();
  });

  it('renders View and Add to Cart buttons', () => {
    render(<ComicComponent comic={mockComic} />);
    
    expect(screen.getByRole('button', { name: /view/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add to cart/i })).toBeInTheDocument();
  });

  it('renders the Credits section', () => {
    render(<ComicComponent comic={mockComic} />);
    expect(screen.getByText('Credits')).toBeInTheDocument();
  });

  it('renders comic image with correct alt text', () => {
    render(<ComicComponent comic={mockComic} />);
    const image = screen.getByAltText('Hulk Vs. Thor: Banner Of War (Trade Paperback)');
    expect(image).toBeInTheDocument();
  });
});
