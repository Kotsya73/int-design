import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, Utensils, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useRestaurantStore } from '../../store/useRestaurantStore';

export const Header: React.FC = () => {
  const { filters, setFilter } = useRestaurantStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter('search', e.target.value);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 text-orange-600 mr-4">
          <Utensils className="h-6 w-6" />
          <span className="text-xl font-bold tracking-tight text-zinc-900">Restaurace ČR</span>
        </Link>

        {/* Search Bar - Visible on all screens now */}
        <div className="flex-1 items-center justify-center px-2 md:px-8 flex">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-5 w-5 text-zinc-400" />
            <Input
              type="search"
              placeholder="Hledat..."
              className="pl-10"
              value={filters.search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-zinc-700 hover:text-orange-600"
          >
            Domů
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium text-zinc-700 hover:text-orange-600"
          >
            O nás
          </Link>
          <Button size="sm">Přihlásit se</Button>
        </nav>

        <Button variant="ghost" size="sm" className="md:hidden ml-2" onClick={toggleMenu}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-6 md:hidden">
          {/* Search bar removed from here */}
          <nav className="flex flex-col gap-4">
            <Link
              to="/"
              className="text-base font-medium text-zinc-700 hover:text-orange-600"
              onClick={() => setIsMenuOpen(false)}
            >
              Domů
            </Link>
            <Link
              to="/about"
              className="text-base font-medium text-zinc-700 hover:text-orange-600"
              onClick={() => setIsMenuOpen(false)}
            >
              O nás
            </Link>
            <Button size="sm" className="w-full" onClick={() => setIsMenuOpen(false)}>
              Přihlásit se
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
