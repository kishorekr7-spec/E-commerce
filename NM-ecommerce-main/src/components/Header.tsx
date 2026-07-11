import { ShoppingCart, Store, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onCartClick: () => void;
  onAdminClick: () => void;
}

export function Header({ onCartClick, onAdminClick }: HeaderProps) {
  const { getTotalItems } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Store className="text-blue-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-800">ShopHub</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onAdminClick}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <User size={20} />
              <span className="hidden sm:inline font-medium">Admin</span>
            </button>

            <button
              onClick={onCartClick}
              className="relative flex items-center gap-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline font-medium">Cart</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
