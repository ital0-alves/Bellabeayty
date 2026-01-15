import { Product } from '@/app/types/product';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => setIsAdding(false), 600);
  };

  return (
    <motion.div 
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        <motion.img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
        {product.colorHex && (
          <motion.div 
            className="absolute top-2 right-2 w-8 h-8 rounded-full border-2 border-white shadow-sm"
            style={{ backgroundColor: product.colorHex }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          />
        )}
      </div>
      <div className="p-3 md:p-4">
        <div className="mb-2">
          <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
          <p className="text-xs text-gray-500">{product.brand}</p>
        </div>
        {product.type && (
          <motion.span 
            className="inline-block px-2 py-1 text-xs rounded-full mb-2"
            style={{ backgroundColor: '#E2F3FD', color: '#304F6D' }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {product.type}
          </motion.span>
        )}
        <div className="flex items-center justify-between mt-3">
          <motion.span 
            className="text-lg font-semibold" 
            style={{ color: '#304F6D' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            R$ {product.price.toFixed(2)}
          </motion.span>
          <motion.button
            onClick={handleAddToCart}
            className="p-2 rounded-full transition-colors hover:bg-gray-100"
            style={{ color: '#E07D54' }}
            whileHover={{ scale: 1.1, rotate: isAdding ? 0 : 5 }}
            whileTap={{ scale: 0.9 }}
            animate={isAdding ? { 
              scale: [1, 1.3, 1],
              rotate: [0, 10, -10, 0]
            } : {}}
            transition={{ duration: 0.6 }}
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}