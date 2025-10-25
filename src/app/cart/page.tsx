'use client';

import Payment from '@/components/Payment';
import ShippingForm from '@/components/ShippingForm';
import useCartStore from '@/stores/cartStore';
import { ShippingFormInputsType } from '@/types';
import { ArrowRight, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

const steps = [
  {
    id: 1,
    title: 'Shopping Cart',
  },
  {
    id: 2,
    title: 'Shipping Address',
  },
  {
    id: 3,
    title: 'Payment Method',
  },
];

// const cartItems: CartProductType[] = [
//   {
//     id: 1,
//     name: 'Adidas CoreFit T-Shirt',
//     shortDescription:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     description:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     price: 39.9,
//     sizes: ['s', 'm', 'l', 'xl', 'xxl'],
//     colors: ['gray', 'purple', 'green'],
//     images: {
//       gray: '/products/1g.png',
//       purple: '/products/1p.png',
//       green: '/products/1gr.png',
//     },
//     quantity: 1,
//     selectedSize: 'm',
//     selectedColor: 'gray',
//   },
//   {
//     id: 2,
//     name: 'Puma Ultra Warm Zip',
//     shortDescription:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     description:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     price: 59.9,
//     sizes: ['s', 'm', 'l', 'xl'],
//     colors: ['gray', 'green'],
//     images: { gray: '/products/2g.png', green: '/products/2gr.png' },
//     quantity: 1,
//     selectedSize: 'xl',
//     selectedColor: 'gray',
//   },
//   {
//     id: 3,
//     name: 'Nike Air Essentials Pullover',
//     shortDescription:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     description:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     price: 69.9,
//     sizes: ['s', 'm', 'l'],
//     colors: ['green', 'blue', 'black'],
//     images: {
//       green: '/products/3gr.png',
//       blue: '/products/3b.png',
//       black: '/products/3bl.png',
//     },
//     quantity: 1,
//     selectedSize: 'l',
//     selectedColor: 'black',
//   },
// ];

const page = () => {
  const [shippingForm, setShippingForm] = useState<ShippingFormInputsType>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeStep = parseInt(searchParams.get('step') || '1');

  const { cart, removeFromCart } = useCartStore();

  return (
    <div className='flex items-center justify-center flex-col gap-8 mt-12'>
      {/* Heading */}
      <h1 className='text-2xl font-medium'>Your Shopping Cart</h1>

      {/* Heading Steps */}
      <div className={`flex flex-col lg:flex-row gap-8 lg:gap-16 `}>
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex items-center gap-2 border-b-2 pb-4 pr-4 ${
              activeStep === step.id ? 'border-gray-800' : 'border-gray-200'
            }`}>
            <div
              className={`w-6 h-6 p-4 rounded-full flex items-center justify-center text-white ${
                activeStep === step.id ? 'bg-gray-800' : 'bg-gray-400'
              } `}>
              {step.id}
            </div>
            <p
              className={`text-sm ${
                activeStep === step.id ? 'text-gray-800' : 'text-gray-400'
              } `}>
              {step.title}
            </p>
          </div>
        ))}
      </div>

      <div className='w-full flex flex-col lg:flex-row gap-12 '>
        {/* Left Container --> steps*/}

        <div className='w-full lg:w-7/12 p-8 border-1 border-gray-200 shadow-md rounded-md  flex flex-col gap-8 '>
          {!cart.length && (
            <div className='flex items-center justify-center flex-col gap-4 my-auto'>
              <p className='text-sm text-gray-500'>
                Your cart is currently empty
              </p>
              <Link
                href={'/'}
                className='px-4 py-2 text-sm rounded-md shadow-md bg-gray-800 text-white hover:bg-gray-600 transition-all duration-300'>
                Shop Now
              </Link>
            </div>
          )}
          {activeStep === 1 ? (
            cart.map((item) => (
              <div
                key={item.id + item.selectedSize + item.selectedColor}
                className='flex items-center justify-between'>
                {/* product details */}
                <div className='flex gap-8'>
                  <div className='relative overflow-hidden w-32 h-32 bg-gray-50 rounded-md ring-1 ring-gray-100 shadow-md'>
                    <Image
                      src={item.images[item.selectedColor]}
                      alt={item.name}
                      fill
                      className='object-contain'
                    />
                  </div>

                  <div className='flex flex-col justify-between'>
                    <div className='flex flex-col gap-1.5'>
                      <p className='text-sm font-medium'>{item.name}</p>
                      <p className='text-xs text-gray-400'>
                        Quantity: {item.quantity}
                      </p>
                      <p className='text-xs text-gray-400'>
                        Size: {item.selectedSize.toUpperCase()}
                      </p>
                      <p className='text-xs text-gray-400'>
                        Color:{' '}
                        {item.selectedColor.charAt(0).toUpperCase() +
                          item.selectedColor.slice(1)}{' '}
                      </p>
                    </div>

                    <p className='font-medium'>${item.price.toFixed(2)}</p>
                  </div>
                </div>

                {/* delete button */}
                <button
                  type='button'
                  onClick={() => removeFromCart(item)}
                  className='flex items-center justify-center bg-red-100 hover:bg-red-200 transition-all duration-300 text-red-400 w-8 h-8 rounded-full cursor-pointer '>
                  <Trash2 className='w-3 h-3 ' />
                </button>
              </div>
            ))
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <Payment />
          ) : (
            'Please fill the shipping form first'
          )}
        </div>

        {/* Right Container-->payment info */}
        <div className='w-full lg:w-5/12 p-8 border-1 border-gray-200 shadow-md rounded-md flex flex-col gap-4 h-max'>
          <h3 className='font-medium'>Cart Details</h3>

          <div className='flex flex-col gap-4 w-full p-2 text-sm'>
            <div className='flex items-center justify-between '>
              <p className=' text-gray-500'>SubTotal</p>
              <p className='font-medium'>
                $
                {cart
                  .reduce((acc, item) => acc + item.price * item.quantity, 0)
                  .toFixed(2)}
              </p>
            </div>

            <div className='flex items-center justify-between '>
              <p className=' text-gray-500'>Discount (10%)</p>
              <p className='font-medium  text-red-400'>-$10</p>
            </div>

            <div className='flex items-center justify-between '>
              <p className=' text-gray-500'>Shipping Fee</p>
              <p className='font-medium'>$10</p>
            </div>
          </div>
          <hr className='border-gray-200' />
          <div className='flex items-center justify-between font-semibold '>
            <p>Total</p>
            <p>
              $
              {cart
                .reduce((acc, item) => acc + item.price * item.quantity, 0)
                .toFixed(2)}
            </p>
          </div>

          {activeStep === 1 && (
            <button
              onClick={() => router.push('/cart?step=2', { scroll: false })}
              className='w-full rounded-lg bg-gray-800 hover:bg-gray-600 transition-all duration-300 text-white px-1 py-2  cursor-pointer flex items-center justify-center gap-2  '>
              <p>Continue</p>
              <ArrowRight className='w-3 h-3' />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default page;
