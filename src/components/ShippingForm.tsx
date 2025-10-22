import { ShippingFormInputsType, shippingFormSchema } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';

const ShippingForm = ({
  setShippingForm,
}: {
  setShippingForm: (data: ShippingFormInputsType) => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(shippingFormSchema),
  });

  const router = useRouter();

  const handleShippingForm: SubmitHandler<ShippingFormInputsType> = (data) => {
    console.log(data);
    setShippingForm(data);
    router.push('/cart?step=3', { scroll: false });
  };
  return (
    <div>
      <h3 className='text-sm font-medium mb-6'>Shipping Form</h3>
      <form
        onSubmit={handleSubmit(handleShippingForm)}
        className='flex flex-col gap-6                                                                                                                                                                                                                                                  '>
        <div className='flex flex-col gap-1'>
          <label
            htmlFor='name'
            className='text-xs text-gray-500 font-medium'>
            Name
          </label>
          <input
            type='text'
            id='name'
            placeholder='John Doe'
            {...register('name')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.name && (
            <p className='text-xs text-red-500'>{errors.name.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <label
            htmlFor='email'
            className='text-xs text-gray-500 font-medium'>
            Email
          </label>
          <input
            type='text'
            id='email'
            placeholder='johndoe@gmail.com'
            {...register('email')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.email && (
            <p className='text-xs text-red-500'>{errors.email.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <label
            htmlFor='phone'
            className='text-xs text-gray-500 font-medium'>
            Phone
          </label>
          <input
            type='text'
            id='phone'
            placeholder='9876543210'
            {...register('phone')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.phone && (
            <p className='text-xs text-red-500'>{errors.phone.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <label
            htmlFor='address'
            className='text-xs text-gray-500 font-medium'>
            Address
          </label>
          <input
            type='text'
            id='address'
            placeholder='123 Main st, Anytown, USA'
            {...register('address')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.address && (
            <p className='text-xs text-red-500'>{errors.address.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-1'>
          <label
            htmlFor='city'
            className='text-xs text-gray-500 font-medium'>
            City
          </label>
          <input
            type='text'
            id='city'
            placeholder='Hyderabad'
            {...register('city')}
            className='outline-none border-b border-gray-200 p-2 text-sm'
          />
          {errors.city && (
            <p className='text-xs text-red-500'>{errors.city.message}</p>
          )}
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

export default ShippingForm;
