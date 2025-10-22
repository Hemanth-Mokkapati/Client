import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

const ShoppingCartIcon = () => {
  return (
    <Link href={'/cart'} className='relative'>
      <ShoppingCart className="w-5 h-5 text-gray-600 " />
      <p className='absolute -top-3 -right-3 w-4 h-4 rounded-full bg-amber-400 text-xs flex items-center justify-center
      text-gray-600'>0</p>
    </Link>
  );
}

export default ShoppingCartIcon