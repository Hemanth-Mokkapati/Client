'use client';

import useCartStore from '@/stores/cartStore';
import { ProductType } from '@/types';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'react-toastify';

const ProductInteraction = ({
  product,
  color,
  size,
}: {
  product: ProductType;
  color: string;
  size: string;
}) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartStore();

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleTypeChange = (type: 'color' | 'size', value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(type, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleQuantityChange = (action: 'inc' | 'dec') => {
    if (action === 'inc') {
      setQuantity((prev) => prev + 1);
    } else if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity,
      id: `${product.id}_${size}_${color}`,
      selectedColor: color,
      selectedSize: size,
    });

    toast.success('Product Added to Cart');
  };

  return (
    <div className='flex flex-col gap-4 '>
      {/* size */}
      <div className='flex flex-col gap-1'>
        <span className='text-sm text-gray-600'>Size</span>
        <div className='flex items-center gap-2'>
          {product.sizes.map((s) => (
            <button
              type='button'
              key={s}
              onClick={() => handleTypeChange('size', s)}
              className={`cursor-pointer p-0.5 border-1 ${
                s === size ? 'border-gray-800' : 'border-gray-200'
              }`}>
              <div
                className={`px-2 py-1 text-xs flex items-center justify-center ${
                  s === size ? 'bg-black text-white' : 'bg-white text-black'
                } `}>
                {s.toUpperCase()}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* color */}
      <div className='flex flex-col gap-1'>
        <span className='text-sm text-gray-600'>Color</span>
        <div className='flex items-center gap-2'>
          {product.colors.map((c) => (
            <button
              type='button'
              key={c}
              onClick={() => handleTypeChange('color', c)}
              className={`cursor-pointer p-0.5 border-1 ${
                c === color ? 'border-gray-400' : 'border-white'
              }`}>
              <div className={`w-6 h-6 `} style={{ backgroundColor: c }}></div>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className='flex flex-col gap-1'>
        <span className='text-sm text-gray-600'>Quantity</span>
        <div className='flex items-center gap-2 '>
          <button
            type='button'
            className={`border-1 border-gray-300 p-1 ${
              quantity === 1 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
            disabled={quantity === 1}
            onClick={() => handleQuantityChange('dec')}>
            <Minus className='w-4 h-4' />
          </button>
          <span>{quantity}</span>
          <button
            type='button'
            className={`border-1 border-gray-300 p-1
                      ${quantity > 9 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            disabled={quantity > 9}
            onClick={() => handleQuantityChange('inc')}>
            <Plus className='w-4 h-4' />
          </button>
        </div>
      </div>

      <button
        type='button'
        onClick={handleAddToCart}
        className='flex items-center justify-center gap-2 bg-gray-800 text-white rounded-md shadow-md cursor-pointer px-4 py-2 text-sm'>
        <Plus className='w-4 h-4' />
        <span>Add To Cart</span>
      </button>
      <button className='flex items-center justify-center gap-2 ring-1 ring-gray-300 shadow-lg rounded-md cursor-pointer text-sm px-4 py-2'>
        <ShoppingCart className='w-4 h-4' />
        <span>Buy Now</span>
      </button>
    </div>
  );
};

export default ProductInteraction;
