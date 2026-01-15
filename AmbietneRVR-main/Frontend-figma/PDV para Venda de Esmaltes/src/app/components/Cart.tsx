import { CartItem } from '@/app/types/product';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function Cart({ 
  items, 
  isOpen, 
  onClose, 
  onUpdateQuantity, 
  onRemoveItem,
  onCheckout 
}: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          
          {/* Cart Panel */}
          <motion.div 
            className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl z-50 flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between" style={{ backgroundColor: '#304F6D' }}>
              <motion.div 
                className="flex items-center gap-2 text-white"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <ShoppingBag className="w-5 h-5" />
                <h2>Carrinho ({items.length})</h2>
              </motion.div>
              <motion.button 
                onClick={onClose} 
                className="text-white hover:opacity-80"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <motion.div 
                  className="flex flex-col items-center justify-center h-full text-gray-400"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ 
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut"
                    }}
                  >
                    <ShoppingBag className="w-16 h-16 mb-4" />
                  </motion.div>
                  <p>Carrinho vazio</p>
                </motion.div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <motion.div 
                        key={item.id} 
                        className="flex gap-3 bg-gray-50 p-3 rounded-lg"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0 }}
                        transition={{ delay: index * 0.05 }}
                        layout
                      >
                        <motion.img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded"
                          whileHover={{ scale: 1.05 }}
                        />
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <h3 className="font-medium text-sm">{item.name}</h3>
                            <motion.button 
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-400 hover:text-red-500"
                              whileHover={{ scale: 1.2, rotate: 90 }}
                              whileTap={{ scale: 0.8 }}
                            >
                              <X className="w-4 h-4" />
                            </motion.button>
                          </div>
                          <p className="text-xs text-gray-500 mb-2">{item.brand}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200">
                              <motion.button
                                onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                className="p-1 hover:bg-gray-100 rounded-l-lg"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Minus className="w-4 h-4" style={{ color: '#304F6D' }} />
                              </motion.button>
                              <motion.span 
                                className="px-2 text-sm"
                                key={item.quantity}
                                initial={{ scale: 1.5, color: '#E07D54' }}
                                animate={{ scale: 1, color: '#000' }}
                                transition={{ duration: 0.3 }}
                              >
                                {item.quantity}
                              </motion.span>
                              <motion.button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-gray-100 rounded-r-lg"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <Plus className="w-4 h-4" style={{ color: '#304F6D' }} />
                              </motion.button>
                            </div>
                            <motion.span 
                              className="font-semibold" 
                              style={{ color: '#304F6D' }}
                              key={`price-${item.quantity}`}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                            >
                              R$ {(item.price * item.quantity).toFixed(2)}
                            </motion.span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div 
                  className="border-t border-gray-200 p-4 space-y-3"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Total:</span>
                    <motion.span 
                      className="text-2xl font-semibold" 
                      style={{ color: '#304F6D' }}
                      key={total}
                      initial={{ scale: 1.3, color: '#E07D54' }}
                      animate={{ scale: 1, color: '#304F6D' }}
                      transition={{ duration: 0.5 }}
                    >
                      R$ {total.toFixed(2)}
                    </motion.span>
                  </div>
                  <motion.button
                    onClick={onCheckout}
                    className="w-full py-3 rounded-lg text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: '#E07D54' }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Finalizar Compra
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}