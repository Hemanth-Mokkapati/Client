'use client';

import useCartStore from '@/stores/cartStore';
import { ProductType } from '@/types';
import { ShoppingCartIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'react-toastify';

const ProductCard = ({ product }: { product: ProductType }) => {
  const [productType, setProductType] = useState({
    color: product.colors[0],
    size: product.sizes[0],
  });

  const { addToCart } = useCartStore();

  const handleAddToCart = () => {
    addToCart({
      ...product,
      id: `${product.id}_${productType.size}_${productType.color}`,
      quantity: 1,
      selectedSize: productType.size,
      selectedColor: productType.color,
    });

    toast.success('Product Added to Cart');
  };

  // console.log(productType)
  return (
    <div className='shadow-lg rounded-lg overflow-hidden'>
      <Link href={`/products/${product.id}?color=${productType.color}&size=${productType.size}`}>
        <div className='relative aspect-[2/3]'>
          <Image
            src={product.images[productType.color]}
            alt={product.name}
            fill
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            className='object-cover hover:scale-105 transition-all duration-300'
          />
        </div>
      </Link>

      <div className='flex flex-col gap-4 p-4'>
        <h3 className=''>{product.name}</h3>
        <p className='text-sm text-gray-500'>{product.shortDescription}</p>

        {/* size and color pickers */}

        <div className='flex items-center gap-12'>
          {/* size picker */}
          <div className='flex flex-col gap-1 justify-center items-start '>
            <p className='text-sm text-gray-500'>size:</p>
            <select
              name='size'
              id='size'
              onChange={(e) => setProductType({ ...productType, size: e.target.value })}
              className='outline-0 px-2 py-1 rounded-md shadow-md ring-1 ring-gray-200'>
              {product.sizes.map((size) => (
                <option
                  key={size}
                  value={size}
                  className='bg-gray-50 rounded-md outline-0 border-0'>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* color picker */}
          <div className='flex flex-col gap-1 justify-center items-start '>
            <p className='text-sm text-gray-500'>Color:</p>
            <div className='flex items-center gap-2 '>
              {product.colors.map((color) => (
                <button
                  onClick={() => setProductType({ ...productType, color: color })}
                  type='button'
                  key={color}
                  className={`p-0.5 flex items-center justify-center rounded-full border-1 
                  border-gray-300 ${productType.color === color ? 'border-gray-500' : ''}
                  `}>
                  <span
                    className='w-4 h-4 rounded-full overflow-hidden'
                    style={{ backgroundColor: color }}></span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* price and add to cart button */}
        <div className='flex items-center justify-between'>
          {/* price */}
          <p className='font-semibold  text-gray-800'>${product.price.toFixed(2)}</p>

          {/* add to cart button */}
          <button
            onClick={handleAddToCart}
            className='flex gap-2 items-center  text-sm ring-1 ring-gray-200 text-gray-800  rounded-md shadow-md px-3 py-1 hover:bg-gray-800 hover:text-white transition-all duration-300 '>
            <ShoppingCartIcon className='w-4 h-4 ' />
            <p>Add To Cart</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
