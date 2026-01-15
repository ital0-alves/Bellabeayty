import { Product } from '@/app/types/product';

export const products: Product[] = [
  // Esmaltes Cremosos
  {
    id: '1',
    name: 'Esmalte Rose Elegance',
    category: 'esmalte',
    type: 'cremoso',
    brand: 'Bella Nails',
    color: 'Rosa',
    colorHex: '#E07D54',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3f4e?w=400',
    description: 'Esmalte cremoso de longa duração'
  },
  {
    id: '2',
    name: 'Esmalte Blue Ocean',
    category: 'esmalte',
    type: 'cremoso',
    brand: 'Bella Nails',
    color: 'Azul',
    colorHex: '#304F6D',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1610992015674-8df7c3b6c9d5?w=400',
    description: 'Esmalte cremoso azul intenso'
  },
  {
    id: '3',
    name: 'Esmalte Soft Yellow',
    category: 'esmalte',
    type: 'cremoso',
    brand: 'Glamour',
    color: 'Amarelo',
    colorHex: '#FFE1A0',
    price: 14.90,
    image: 'https://images.unsplash.com/photo-1619450238161-e2f8e2b9c9f3?w=400',
    description: 'Esmalte cremoso amarelo pastel'
  },
  {
    id: '4',
    name: 'Esmalte Sage Green',
    category: 'esmalte',
    type: 'cremoso',
    brand: 'Glamour',
    color: 'Verde',
    colorHex: '#B99481',
    price: 14.90,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400',
    description: 'Esmalte cremoso verde sage'
  },
  // Esmaltes Metálicos
  {
    id: '5',
    name: 'Esmalte Gold Shine',
    category: 'esmalte',
    type: 'metalico',
    brand: 'Luxe Beauty',
    color: 'Dourado',
    colorHex: '#FFE1A0',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400',
    description: 'Esmalte metálico dourado'
  },
  {
    id: '6',
    name: 'Esmalte Silver Moon',
    category: 'esmalte',
    type: 'metalico',
    brand: 'Luxe Beauty',
    color: 'Prateado',
    colorHex: '#E6E1DD',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400',
    description: 'Esmalte metálico prateado'
  },
  // Esmaltes Glitter
  {
    id: '7',
    name: 'Esmalte Pink Glitter',
    category: 'esmalte',
    type: 'glitter',
    brand: 'Sparkle Pro',
    color: 'Rosa',
    colorHex: '#E07D54',
    price: 16.90,
    image: 'https://images.unsplash.com/photo-1610992015606-2fe7d4d8c335?w=400',
    description: 'Esmalte com glitter rosa'
  },
  {
    id: '8',
    name: 'Esmalte Blue Sparkle',
    category: 'esmalte',
    type: 'glitter',
    brand: 'Sparkle Pro',
    color: 'Azul',
    colorHex: '#E2F3FD',
    price: 16.90,
    image: 'https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=400',
    description: 'Esmalte com glitter azul'
  },
  // Esmaltes Matte
  {
    id: '9',
    name: 'Esmalte Matte Coral',
    category: 'esmalte',
    type: 'matte',
    brand: 'Bella Nails',
    color: 'Coral',
    colorHex: '#E07D54',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400',
    description: 'Esmalte fosco coral'
  },
  {
    id: '10',
    name: 'Esmalte Matte Nude',
    category: 'esmalte',
    type: 'matte',
    brand: 'Glamour',
    color: 'Nude',
    colorHex: '#E6E1DD',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1630019564597-8cda3810c42e?w=400',
    description: 'Esmalte fosco nude'
  },
  // Esmaltes Gel
  {
    id: '11',
    name: 'Gel Polish Red',
    category: 'esmalte',
    type: 'gel',
    brand: 'Gel Pro',
    color: 'Vermelho',
    colorHex: '#E07D54',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1610992015278-e7afe1e65978?w=400',
    description: 'Esmalte em gel vermelho'
  },
  {
    id: '12',
    name: 'Gel Polish Navy',
    category: 'esmalte',
    type: 'gel',
    brand: 'Gel Pro',
    color: 'Azul Marinho',
    colorHex: '#304F6D',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1583241800698-64a97e0bf3e0?w=400',
    description: 'Esmalte em gel azul marinho'
  },
  // Acessórios
  {
    id: '13',
    name: 'Kit Alicate de Cutícula',
    category: 'acessorio',
    brand: 'Pro Tools',
    price: 35.90,
    image: 'https://images.unsplash.com/photo-1599948128020-9a44d19e2928?w=400',
    description: 'Alicate profissional de aço inox'
  },
  {
    id: '14',
    name: 'Lixa de Unha Profissional',
    category: 'acessorio',
    brand: 'Pro Tools',
    price: 8.90,
    image: 'https://images.unsplash.com/photo-1610992015674-8df7c3b6c9d5?w=400',
    description: 'Kit com 5 lixas de unha'
  },
  {
    id: '15',
    name: 'Base Fortificante',
    category: 'acessorio',
    brand: 'Bella Nails',
    price: 19.90,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400',
    description: 'Base fortalecedora de unhas'
  },
  {
    id: '16',
    name: 'Top Coat Extra Brilho',
    category: 'acessorio',
    brand: 'Glamour',
    price: 17.90,
    image: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3f4e?w=400',
    description: 'Finalizador com brilho intenso'
  },
  {
    id: '17',
    name: 'Removedor de Esmalte',
    category: 'acessorio',
    brand: 'Luxe Beauty',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=400',
    description: 'Removedor sem acetona 200ml'
  },
  {
    id: '18',
    name: 'Óleo de Cutícula',
    category: 'acessorio',
    brand: 'Sparkle Pro',
    price: 15.90,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400',
    description: 'Óleo hidratante para cutículas'
  }
];

export const brands = [...new Set(products.map(p => p.brand))];
export const colors = [...new Set(products.filter(p => p.color).map(p => p.color))];
export const types = [...new Set(products.filter(p => p.type).map(p => p.type))];
