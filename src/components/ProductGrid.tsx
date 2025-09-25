import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';

export default function ProductGrid() {
  const products = [
    {
      id: 1,
      name: 'Modern Sofa Set',
      price: '₹45,999',
      originalPrice: '₹55,999',
      discount: '18% OFF',
      rating: 4.5,
      reviews: 234,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: true
    },
    {
      id: 2,
      name: 'Wooden Dining Table',
      price: '₹28,999',
      originalPrice: '₹35,999',
      discount: '19% OFF',
      rating: 4.3,
      reviews: 156,
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: false
    },
    {
      id: 3,
      name: 'Queen Size Bed',
      price: '₹32,999',
      originalPrice: '₹42,999',
      discount: '23% OFF',
      rating: 4.7,
      reviews: 189,
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: true
    },
    {
      id: 4,
      name: 'Office Chair',
      price: '₹8,999',
      originalPrice: '₹12,999',
      discount: '31% OFF',
      rating: 4.2,
      reviews: 98,
      image: 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: false
    },
    {
      id: 5,
      name: 'Coffee Table',
      price: '₹15,999',
      originalPrice: '₹19,999',
      discount: '20% OFF',
      rating: 4.4,
      reviews: 145,
      image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: false
    },
    {
      id: 6,
      name: 'Wardrobe',
      price: '₹52,999',
      originalPrice: '₹65,999',
      discount: '20% OFF',
      rating: 4.6,
      reviews: 203,
      image: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: true
    },
    {
      id: 7,
      name: 'Bookshelf',
      price: '₹12,999',
      originalPrice: '₹16,999',
      discount: '24% OFF',
      rating: 4.1,
      reviews: 87,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: false
    },
    {
      id: 8,
      name: 'Accent Chair',
      price: '₹18,999',
      originalPrice: '₹24,999',
      discount: '24% OFF',
      rating: 4.5,
      reviews: 167,
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      isNew: true
    }
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg">
            Discover our best-selling furniture and home decor items
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                      NEW
                    </span>
                  )}
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    {product.discount}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                
                {/* Rating */}
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-lg font-bold text-gray-800">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">
                      {product.originalPrice}
                    </span>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}