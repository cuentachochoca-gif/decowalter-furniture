export type Category = 'tocadores' | 'comodas' | 'roperos' | 'escritorios' | 'zapateras'

export type Product = {
  id: string
  category: Category
  name: string
  image?: string
  price: number
}

export const categories: { id: Category; label: string }[] = [
  { id: 'tocadores', label: 'Tocadores' },
  { id: 'comodas', label: 'Cómodas' },
  { id: 'roperos', label: 'Roperos' },
  { id: 'escritorios', label: 'Escritorios' },
  { id: 'zapateras', label: 'Zapateras' },
]

export const products: Product[] = [
  { id: 'zapatera-una-puerta', category: 'zapateras', name: 'Zapatera de 1 puerta', price: 180 },
  { id: 'escritorio-multifuncional', category: 'escritorios', name: 'Escritorio multifuncional', price: 185 },
  { id: 'ropero-140', category: 'roperos', name: 'Ropero de 1.40 m', price: 750 },
  { id: 'comoda', category: 'comodas', name: 'Cómoda de 80 cm', price: 380 },
  { id: 'tocador', category: 'tocadores', name: 'Tocador de 1.10 m', price: 470 },
  { id: 'tocador-80-led', category: 'tocadores', name: 'Tocador de 80 cm con espejo LED', image: 'tocador-80-led', price: 630 },
  { id: 'tocador-80-repisas', category: 'tocadores', name: 'Tocador de 80 cm con repisas', image: 'tocador-80-repisas', price: 420 },
  { id: 'tocador-80-compacto', category: 'tocadores', name: 'Tocador compacto de 80 cm', image: 'tocador-80-compacto', price: 370 },
  { id: 'tocador-60', category: 'tocadores', name: 'Tocador de 60 cm', image: 'tocador-60', price: 270 },
  { id: 'comoda-tocador', category: 'comodas', name: 'Cómoda tocador', image: 'comoda-tocador', price: 430 },
  { id: 'comoda-120', category: 'comodas', name: 'Cómoda de 1.20 m', image: 'comoda-120', price: 510 },
  { id: 'ropero-180', category: 'roperos', name: 'Ropero de 1.80 m', image: 'ropero-180', price: 1300 },
]

export function imageSource(name: string, width: number) {
  const path = `/img/${name}.webp`
  return import.meta.env.DEV ? path : `/.netlify/images?url=${path}&w=${width}&fm=webp&q=85`
}

export function whatsapp(message = '¡Hola, Decowalter! Quisiera comprar un mueble de su catálogo. ¿Tienen algún descuento disponible?') {
  return `https://wa.me/51953196643?text=${encodeURIComponent(message)}`
}

export function whatsappOrder(items: { name: string; quantity: number }[]) {
  const list = items.map(({ name, quantity }) => `• ${quantity} × ${name}`).join('\n')
  return whatsapp(`¡Hola, Decowalter! Quisiera comprar lo siguiente de su catálogo:\n\n${list}\n\n¿Están disponibles? ¿Hay algún descuento para este pedido?`)
}
