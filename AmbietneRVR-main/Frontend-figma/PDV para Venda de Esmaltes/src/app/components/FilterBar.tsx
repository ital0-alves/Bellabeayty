import { Filter, X } from 'lucide-react';
import { brands, colors, types } from '@/app/data/products';
import { ProductCategory, ProductType } from '@/app/types/product';
import { motion, AnimatePresence } from 'motion/react';

interface FilterBarProps {
  selectedCategory: ProductCategory | 'all';
  selectedBrand: string;
  selectedColor: string;
  selectedType: ProductType | '';
  onCategoryChange: (category: ProductCategory | 'all') => void;
  onBrandChange: (brand: string) => void;
  onColorChange: (color: string) => void;
  onTypeChange: (type: ProductType | '') => void;
  onClearFilters: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function FilterBar({
  selectedCategory,
  selectedBrand,
  selectedColor,
  selectedType,
  onCategoryChange,
  onBrandChange,
  onColorChange,
  onTypeChange,
  onClearFilters,
  isOpen,
  onToggle
}: FilterBarProps) {
  const hasFilters = selectedCategory !== 'all' || selectedBrand || selectedColor || selectedType;

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <motion.button 
          onClick={onToggle}
          className="flex items-center gap-2 w-full md:hidden px-4 py-2 rounded-lg transition-colors"
          style={{ backgroundColor: isOpen ? '#E2F3FD' : '#F5F5F5' }}
          whileTap={{ scale: 0.98 }}
        >
          <Filter className="w-5 h-5" style={{ color: '#304F6D' }} />
          <span style={{ color: '#304F6D' }}>Filtros</span>
          <AnimatePresence>
            {hasFilters && (
              <motion.span 
                className="ml-auto w-2 h-2 rounded-full" 
                style={{ backgroundColor: '#E07D54' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              />
            )}
          </AnimatePresence>
        </motion.button>

        <AnimatePresence>
          {(isOpen || window.innerWidth >= 768) && (
            <motion.div 
              className={`${isOpen ? 'block' : 'hidden'} md:block mt-3 md:mt-0`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col md:flex-row gap-3">
                {/* Categoria */}
                <motion.div 
                  className="flex-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <select
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value as ProductCategory | 'all')}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50"
                    style={{ 
                      backgroundColor: selectedCategory !== 'all' ? '#E2F3FD' : 'white',
                      color: '#304F6D'
                    }}
                  >
                    <option value="all">Todas Categorias</option>
                    <option value="esmalte">Esmaltes</option>
                    <option value="acessorio">Acessórios</option>
                  </select>
                </motion.div>

                {/* Marca */}
                <motion.div 
                  className="flex-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <select
                    value={selectedBrand}
                    onChange={(e) => onBrandChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50"
                    style={{ 
                      backgroundColor: selectedBrand ? '#E2F3FD' : 'white',
                      color: '#304F6D'
                    }}
                  >
                    <option value="">Todas Marcas</option>
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </motion.div>

                {/* Tipo */}
                {selectedCategory !== 'acessorio' && (
                  <motion.div 
                    className="flex-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <select
                      value={selectedType}
                      onChange={(e) => onTypeChange(e.target.value as ProductType | '')}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={{ 
                        backgroundColor: selectedType ? '#E2F3FD' : 'white',
                        color: '#304F6D'
                      }}
                    >
                      <option value="">Todos Tipos</option>
                      {types.map(type => (
                        <option key={type} value={type}>
                          {type?.charAt(0).toUpperCase() + type?.slice(1)}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}

                {/* Cor */}
                {selectedCategory !== 'acessorio' && (
                  <motion.div 
                    className="flex-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <select
                      value={selectedColor}
                      onChange={(e) => onColorChange(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-opacity-50"
                      style={{ 
                        backgroundColor: selectedColor ? '#E2F3FD' : 'white',
                        color: '#304F6D'
                      }}
                    >
                      <option value="">Todas Cores</option>
                      {colors.map(color => (
                        <option key={color} value={color}>{color}</option>
                      ))}
                    </select>
                  </motion.div>
                )}

                {/* Limpar filtros */}
                <AnimatePresence>
                  {hasFilters && (
                    <motion.button
                      onClick={onClearFilters}
                      className="px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors hover:opacity-80"
                      style={{ backgroundColor: '#E07D54', color: 'white' }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden md:inline">Limpar</span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}