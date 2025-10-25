// {
//     id: 6,
//     name: 'Nike Air Max 270',
//     shortDescription: 'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     description:
//       'Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.',
//     price: 59.9,
//     sizes: ['40', '42', '43', '44'],
//     colors: ['gray', 'white'],
//     images: { gray: '/products/6g.png', white: '/products/6w.png' },
//   },

import ProductInteraction from '@/components/ProductInteraction';
import { products } from '@/components/ProductList';
import Image from 'next/image';

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  // Later, fetch product details from a database or API
  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return {
      title: 'Product Not Found',
      description: 'The requested product does not exist.',
    };
  }
  return {
    title: product.name,
    description: product.description,
  };
};

const ProductPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color: string; size: string }>;
}) => {
  const { id } = await params;
  const { color, size } = await searchParams;

  const product = products.find((p) => p.id === Number(id));
  if (!product) return null;

  return (
    <div className='mt-12 flex flex-col lg:flex-row lg:gap-12 '>
      <div className=' w-full  lg:w-5/12 relative aspect-[2/3]'>
        <Image
          src={product.images[color]}
          alt={product.name}
          fill
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          className='object-contain rounded-xl hover:scale-105 transition-all duration-300'
        />
      </div>

      <div className='w-full lg:w-7/12 flex flex-col gap-4 p-2'>
        <h1 className='text-2xl font-medium'>{product.name}</h1>
        <p className=' text-gray-500'>{product.description}</p>
        <p className='text-2xl font-medium'>${product.price.toFixed(2)}</p>

        {/* interactions */}
        <ProductInteraction product={product} color={color} size={size} />

        {/* card info */}
        <div className='flex items-center gap-1'>
          <Image src='/klarna.png' alt='klarna' width={50} height={25} className='rounded-md' />
          <Image src='/cards.png' alt='cards' width={50} height={25} className='rounded-md' />
          <Image src='/stripe.png' alt='stripe' width={50} height={25} className='rounded-md' />
        </div>
        {/* Terms and Conditions */}
        {/*  // TODO: change the span's to proper links */}
        <p className='text-gray-500 text-xs'>
          {' '}
          By clicking Pay Now, you agree to our{' '}
          <span className='underline hover:text-black'>Terms & Conditions</span> and{' '}
          <span className='underline hover:text-black'>Privacy Policy</span>. You authorize us to
          charge your selected payment method for the total amount shown. All sales are subject to
          our return and <span className='underline hover:text-black'>Refund Policies</span>.
        </p>
      </div>
    </div>
  );
};

export default ProductPage;
