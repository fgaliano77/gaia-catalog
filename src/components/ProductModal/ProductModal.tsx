import { useEffect, useState } from 'react'
import { X, ShoppingBag } from 'lucide-react'
import type { Product } from '../../types'
import { useCartStore } from '../../store/cartStore'

interface Props {
  product: Product | null
  onClose: () => void
}

export default function ProductModal({ product, onClose }: Props) {
  const { addItem, openCart } = useCartStore()
  const gallery = product ? [product.image, ...(product.images ?? [])] : []
  const [active, setActive] = useState(0)

  useEffect(() => {
    setActive(0)
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [product, onClose])

  if (!product) return null

  const handleAdd = () => {
    addItem(product)
    openCart()
    onClose()
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-40 z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl pointer-events-auto grid grid-cols-1 sm:grid-cols-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Gallery */}
          <div>
            <div className="bg-[#f8f6f3] aspect-square">
              <img
                src={gallery[active]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-2 p-3 overflow-x-auto">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setActive(i)}
                    className={`w-14 h-14 flex-shrink-0 bg-[#f8f6f3] border ${
                      i === active ? 'border-gray-900' : 'border-transparent'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex flex-col">
            <button
              onClick={onClose}
              className="self-end text-gray-400 hover:text-gray-900 transition-colors mb-4"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            <p className="text-xs text-gray-400 tracking-wide">{product.material}</p>
            <h2 className="text-xl text-gray-900 font-light mt-1">{product.name}</h2>
            <p className="text-xs text-gray-400 tracking-wide mt-1">Código: {product.sku}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-lg font-medium text-gray-900">
                ${product.price.toLocaleString('es-UY')}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice.toLocaleString('es-UY')}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mt-4 flex-1">
              {product.description}
            </p>
            <button
              onClick={handleAdd}
              className="mt-6 bg-gray-900 text-white py-4 text-xs tracking-[0.2em] uppercase hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={14} strokeWidth={1.5} />
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
