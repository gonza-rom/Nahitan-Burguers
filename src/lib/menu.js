// lib/menu.js
import { createClient } from '@supabase/supabase-js';

export const CATEGORIAS = [
  { id: 'burgers', nombre: "Burger's" },
  { id: 'zapping', nombre: 'Zapping' },
  { id: 'milas-lomos', nombre: 'Milas y Lomos' },
  { id: 'bebidas', nombre: 'Bebidas' },
];

export const MENU = [
  {
    id: 'nahitan',
    categoria: 'burgers',
    nombre: 'Burger Nahitan',
    ingredientes: ['Triple cheddar Milkau', 'Medallón 120gr', 'Panceta ahumada', 'Cebolla caramelizada', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 12000, Doble: 14000, Triple: 16000 },
  },
  {
    id: 'cheese',
    categoria: 'burgers',
    nombre: 'Burger Cheese',
    ingredientes: ['Cuádruple cheddar Milkau', 'Medallón 120gr', 'Barbacoa', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 10500, Doble: 12500, Triple: 14500 },
  },
  {
    id: 'cheese-onion',
    categoria: 'burgers',
    nombre: 'Burger Cheese Onion',
    ingredientes: ['Doble cheddar Milkau', 'Medallón 120gr', 'Panceta ahumada', '3 aros de cebolla rebozados', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/cheese-onion/cheese-onion.jpeg',
    precios: { Simple: 13150, Doble: 15150, Triple: 17150 },
  },
  {
    id: 'especial',
    categoria: 'burgers',
    nombre: 'Burger Especial',
    ingredientes: ['Triple queso Dambo La Paulina', 'Medallón 120gr', 'Jamón cocido Lario', 'Lechuga fresca', 'Tomate', 'Huevo', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/especial/especial.jpeg',
    precios: { Simple: 13000, Doble: 15000, Triple: 17000 },
  },
  {
    id: 'de-lujo',
    categoria: 'burgers',
    nombre: 'Burger De Lujo',
    ingredientes: ['Triple cheddar Milkau', 'Medallón 120gr', 'Panceta ahumada', 'Cebolla morada', 'Lechuga fresca', 'Tomate', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 14000, Doble: 16000, Triple: 18000 },
  },
  {
    id: 'oklahoma',
    categoria: 'burgers',
    nombre: 'Burger Oklahoma',
    ingredientes: ['Triple cheddar Milkau', 'Medallón smasheado con cebolla', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/oklahoma/oklahoma.jpeg',
    precios: { Simple: 12000, Doble: 14000, Triple: 16000 },
  },
  {
    id: 'roque',
    categoria: 'burgers',
    nombre: 'Burger Roque',
    ingredientes: ['Medallón 120gr (uno smasheado c/ cebolla y roquefort, otro con Dambo)', 'Panceta ahumada', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Doble: 17000, Triple: 19000 },
  },
  {
    id: 'crispy',
    categoria: 'burgers',
    nombre: 'Burger Crispy',
    ingredientes: ['Triple cheddar Milkau', 'Medallón 120gr', 'Panceta ahumada', 'Cebolla crispy', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 12000, Doble: 14000, Triple: 16000 },
  },
  {
    id: 'cheta',
    categoria: 'burgers',
    nombre: 'Burger Cheta',
    ingredientes: ['Doble queso cheddar Milkau', 'Medallón 120gr', 'Lechuga fresca', 'Tomate', 'Huevo', 'Mayo Nahitan'],
    incluye: 'Con pote y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 15000, Doble: 17000 },
  },
  {
    id: 'muzza',
    categoria: 'burgers',
    nombre: 'Burger Muzza',
    ingredientes: ['Doble queso cheddar Milkau', 'Medallón 120gr', 'Panceta ahumada', 'Bastones de muzzarella', 'Barbacoa', 'Mayo Nahitan'],
    incluye: 'Con pote y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Doble: 15000, Triple: 17000 },
  },
  {
    id: 'zapping-especial',
    categoria: 'zapping',
    nombre: 'Zapping Especial',
    ingredientes: ['Medallón de carne', 'Lechuga fresca', 'Tomate', 'Jamón cocido Lario', 'Queso cremoso', 'Huevo', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 15000, Doble: 19000 },
  },
  {
    id: 'zapping-cheddar',
    categoria: 'zapping',
    nombre: 'Zapping Cheddar',
    ingredientes: ['Medallón de carne', 'Cheddar Milkau', 'Panceta ahumada', 'Cebolla caramelizada', 'Barbacoa', 'Mayo Nahitan'],
    incluye: 'Con papas y dip de mayo.',
    imagen: '/sin-imagen.png',
    precios: { Simple: 18500, Doble: 22000 },
  },
  {
    id: 'mila-comun',
    categoria: 'milas-lomos',
    nombre: 'Mila Común',
    ingredientes: ['Mila de nalga', 'Mayo', 'Mostaza', 'Lechuga fresca', 'Tomate'],
    incluye: 'Con papas fritas y dip de mayo.',
    imagen: '/mila-comun/mila-comun.jpeg',
    precios: { Único: 15000 },
  },
  {
    id: 'mila-especial',
    categoria: 'milas-lomos',
    nombre: 'Mila Especial',
    ingredientes: ['Mila de nalga', 'Huevo', 'Queso Dambo La Paulina', 'Jamón cocido Lario', 'Lechuga fresca', 'Tomate', 'Mayo', 'Mostaza'],
    incluye: 'Con papas fritas y dip de mayo.',
    imagen: '/mila-especial/mila-especial.jpeg',
    precios: { Único: 18000 },
  },
  {
    id: 'lomo-especial',
    categoria: 'milas-lomos',
    nombre: 'Lomo Especial',
    ingredientes: ['Bife de lomo', 'Lechuga fresca', 'Tomate', 'Huevo', 'Queso Dambo La Paulina', 'Jamón cocido Lario', 'Mayo', 'Mostaza'],
    incluye: 'Con papas fritas y dip de mayo.',
    imagen: '/lomo-especial/lomo-especial.jpeg',
    precios: { Único: 18000 },
  },
  {
    id: 'pepsi',
    categoria: 'bebidas',
    nombre: 'Pepsi',
    ingredientes: [],
    incluye: 'Lata 354cc bien fría.',
    imagen: '/bebidas/pepsi.jpg',
    precios: { Lata: 2500 },
  },
  {
    id: 'seven-up',
    categoria: 'bebidas',
    nombre: 'Seven Up',
    ingredientes: [],
    incluye: 'Lata 354cc bien fría.',
    imagen: '/bebidas/seven-up.webp',
    precios: { Lata: 2500 },
  },
  {
    id: 'mirinda',
    categoria: 'bebidas',
    nombre: 'Mirinda',
    ingredientes: [],
    incluye: 'Lata 354cc bien fría.',
    imagen: '/bebidas/mirinda.webp',
    precios: { Lata: 2500 },
  },
  {
    id: 'secco-pomelo',
    categoria: 'bebidas',
    nombre: 'Secco Pomelo',
    ingredientes: [],
    incluye: 'Botella 500cc bien fría.',
    imagen: '/bebidas/secco-pomelo.png',
    precios: { Botella: 1500 },
  },
];

export function fmtPrecio(n) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0,
  }).format(n);
}

// Lee el menú en vivo desde la misma base de datos que usa el sistema de caja
// (Nahitan-POS), para que un cambio de precio o producto ahí se refleje acá
// sin tocar código. Si la base no responde, se usa el menú fijo de arriba.
export async function getMenu() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      { auth: { persistSession: false } }
    );

    const [{ data: categoriasDb, error: errCategorias }, { data: productosDb, error: errProductos }] =
      await Promise.all([
        supabase.from('categorias').select('id, nombre').order('orden'),
        supabase
          .from('productos')
          .select('id, categoria_id, nombre, descripcion, ingredientes, imagen, variantes')
          .eq('activo', true)
          .order('orden'),
      ]);

    if (errCategorias || errProductos || !categoriasDb?.length || !productosDb?.length) {
      throw errCategorias || errProductos || new Error('El menú de la base de datos está vacío');
    }

    const menu = productosDb.map((p) => ({
      id: p.id,
      categoria: p.categoria_id,
      nombre: p.nombre,
      ingredientes: p.ingredientes || [],
      incluye: p.descripcion || '',
      imagen: p.imagen || '/sin-imagen.png',
      precios: Object.fromEntries(p.variantes.map((v) => [v.nombre, v.precio])),
    }));

    return { categorias: categoriasDb, menu };
  } catch (e) {
    console.error('No se pudo leer el menú desde Supabase, se usa el menú de respaldo:', e?.message || e);
    return { categorias: CATEGORIAS, menu: MENU };
  }
}