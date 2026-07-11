import { X, ShoppingCart, Package, Tag } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

interface ProductDetailsProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetails({ product, isOpen, onClose }: ProductDetailsProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowAddedMessage(true);
    setTimeout(() => {
      setShowAddedMessage(false);
      setQuantity(1);
      onClose();
    }, 1500);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />

      <div className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-4xl md:w-full bg-white rounded-xl shadow-2xl z-50 overflow-hidden">
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={onClose}
            className="p-2 bg-white hover:bg-gray-100 rounded-full shadow-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(100vh-2rem)]">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <div className="relative">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg shadow-md"
              />
              {product.stockQuantity < 10 && product.stockQuantity > 0 && (
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                  Only {product.stockQuantity} left
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="text-blue-600" size={18} />
                <span className="text-sm font-medium text-gray-600">{product.category}</span>
              </div>

              <h2 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h2>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </span>
                <div className="flex items-center gap-2 text-gray-600">
                  <Package size={18} />
                  <span className="text-sm">
                    {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Product Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {product.stockQuantity > 0 && (
                <>
                  <div className="mb-6">
                    <label htmlFor="detail-qty" className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      id="detail-qty"
                      type="number"
                      min="1"
                      max={product.stockQuantity}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(product.stockQuantity, parseInt(e.target.value) || 1)))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-3 text-lg"
                  >
                    <ShoppingCart size={24} />
                    {showAddedMessage ? 'Added to Cart!' : 'Add to Cart'}
                  </button>
                </>
              )}

              {product.stockQuantity === 0 && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-center font-medium">
                  This product is currently out of stock
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
