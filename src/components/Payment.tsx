import { paymentFormSchema } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentFormSchema),
  });

  const router = useRouter();

  return (
    <div>
      <h3 className='text-sm font-medium mb-6'>Payment Form</h3>
      <form
        onSubmit={handleSubmit(() => {})}
        className='flex flex-col gap-6                                                                                                                                                                                                                                                  '>
        <div className='flex flex-col gap-1'>
          <label htmlFor='cardHolder' className='text-xs text-gray-500 font-medium'>
            Name On Card
          </label>
          <input
            type='text'
            id='cardHolder'
            placeholder='John Doe'
            {...register('cardHolder')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.cardHolder && <p className='text-xs text-red-500'>{errors.cardHolder.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='cardNumber' className='text-xs text-gray-500 font-medium'>
            Card Number
          </label>
          <input
            type='text'
            id='cardNumber'
            placeholder='1234 5678 9012 3456'
            {...register('cardNumber')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.cardNumber && <p className='text-xs text-red-500'>{errors.cardNumber.message}</p>}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='expirationDate' className='text-xs text-gray-500 font-medium'>
            Expiration Date
          </label>
          <input
            type='text'
            id='expirationDate'
            placeholder='10/24'
            {...register('expirationDate')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.expirationDate && (
            <p className='text-xs text-red-500'>{errors.expirationDate.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <label htmlFor='cvv' className='text-xs text-gray-500 font-medium'>
            CVV
          </label>
          <input
            type='text'
            id='cvv'
            placeholder='976'
            {...register('cvv')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.cvv && <p className='text-xs text-red-500'>{errors.cvv.message}</p>}
        </div>

        <div className='flex gap-1 items-center mt-1'>
          <Image src='/klarna.png' alt='klarna' width={50} height={25} className='rounded-md' />
          <Image src='/cards.png' alt='cards' width={50} height={25} className='rounded-md' />
          <Image src='/stripe.png' alt='stripe' width={50} height={25} className='rounded-md' />
        </div>

        <button
          type='submit'
          className='w-full rounded-lg bg-gray-800 hover:bg-gray-600 transition-all duration-300 text-white px-1 py-2  cursor-pointer flex items-center justify-center gap-2  '>
          <p>Continue</p>
          <ArrowRight className='w-3 h-3' />
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
