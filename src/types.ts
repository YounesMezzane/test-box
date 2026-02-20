export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  itemsCount: string;
  image: string;
  stock: number;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'small-box',
    name: 'Small Box',
    price: 99,
    description: 'A great start to your mystery journey.',
    itemsCount: '2-3 items',
    image: 'https://picsum.photos/seed/box1/800/800',
    stock: 24,
  },
  {
    id: 'big-box',
    name: 'Big Box',
    price: 199,
    description: 'Our most popular choice with amazing value.',
    itemsCount: '4-6 items',
    image: 'https://picsum.photos/seed/box2/800/800',
    stock: 12,
    isBestSeller: true,
  },
  {
    id: 'crazy-box',
    name: 'Crazy Box',
    price: 299,
    description: 'The ultimate luxury mystery experience.',
    itemsCount: '7-10 items',
    image: 'https://picsum.photos/seed/box3/800/800',
    stock: 5,
  },
];

export const MOROCCAN_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Fes', 'Tangier', 'Agadir', 'Meknes', 'Oujda', 'Kenitra', 'Tetouan', 'Safi', 'Mohammedia', 'Beni Mellal', 'El Jadida', 'Taza', 'Nador', 'Settat', 'Ksar El Kebir', 'Larache', 'Khemisset'
];
