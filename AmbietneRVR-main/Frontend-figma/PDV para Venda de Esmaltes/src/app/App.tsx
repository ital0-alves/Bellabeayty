import { useState, useMemo } from 'react';
import { Header } from '@/app/components/Header';
import { FilterBar } from '@/app/components/FilterBar';
import { ProductCard } from '@/app/components/ProductCard';
import { Cart } from '@/app/components/Cart';
import { Checkout } from '@/app/components/Checkout';
import { products } from '@/app/data/products';
import { Product, CartItem, ProductCategory, ProductType } from '@/app/types/product';
import { motion } from 'motion/react';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filtros
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedType, setSelectedType] = useState<ProductType | ''>('');

  // Produtos filtrados
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedBrand && product.brand !== selectedBrand) return false;
      if (selectedColor && product.color !== selectedColor) return false;
      if (selectedType && product.type !== selectedType) return false;
      return true;
    });
  }, [selectedCategory, selectedBrand, selectedColor, selectedType]);

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        toast.success(`${product.name} adicionado novamente!`, {
          duration: 2000,
        });
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`${product.name} adicionado ao carrinho!`, {
        duration: 2000,
      });
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    const item = cart.find(i => i.id === id);
    if (item) {
      toast.info(`${item.name} removido do carrinho`, {
        duration: 2000,
      });
    }
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('');
    setSelectedColor('');
    setSelectedType('');
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckout(true);
  };

  const handleCheckoutComplete = () => {
    setCart([]);
    setIsCheckout(false);
    toast.success('Compra finalizada com sucesso!', {
      duration: 3000,
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (isCheckout) {
    return (
      <>
        <Toaster position="top-center" richColors />
        <Checkout
          items={cart}
          total={cartTotal}
          onBack={() => {
            setIsCheckout(false);
            setIsCartOpen(true);
          }}
          onComplete={handleCheckoutComplete}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAFA' }}>
      <Toaster position="top-center" richColors />
      
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />

      <FilterBar
        selectedCategory={selectedCategory}
        selectedBrand={selectedBrand}
        selectedColor={selectedColor}
        selectedType={selectedType}
        onCategoryChange={setSelectedCategory}
        onBrandChange={setSelectedBrand}
        onColorChange={setSelectedColor}
        onTypeChange={setSelectedType}
        onClearFilters={handleClearFilters}
        isOpen={isFilterOpen}
        onToggle={() => setIsFilterOpen(!isFilterOpen)}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <motion.div 
          className="mb-8 text-center py-8 md:py-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl mb-3" 
            style={{ color: '#304F6D' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Produtos para Manicure
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Explore nossa coleção completa de esmaltes e acessórios profissionais
          </motion.p>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p className="text-gray-400 text-lg mb-4">Nenhum produto encontrado</p>
            <motion.button
              onClick={handleClearFilters}
              className="mt-4 px-6 py-2 rounded-lg text-white"
              style={{ backgroundColor: '#E07D54' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Limpar Filtros
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Cart
        items={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}