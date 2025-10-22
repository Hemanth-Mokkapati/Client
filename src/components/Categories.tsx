'use client';

import { Briefcase, Footprints, Glasses, Hand, Shirt, ShoppingBasket, Venus } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const categories = [
  {
    name: 'All',
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: 'all',
  },
  {
    name: 'T-shirts',
    icon: <Shirt className="w-4 h-4" />,
    slug: 't-shirts',
  },
  {
    name: 'Shoes',
    icon: <Footprints className="w-4 h-4" />,
    slug: 'shoes',
  },
  {
    name: 'Accessories',
    icon: <Glasses className="w-4 h-4" />,
    slug: 'accessories',
  },
  {
    name: 'Bags',
    icon: <Briefcase className="w-4 h-4" />,
    slug: 'bags',
  },
  {
    name: 'Dresses',
    icon: <Venus className="w-4 h-4" />,
    slug: 'dresses',
  },
  {
    name: 'Jackets',
    icon: <Shirt className="w-4 h-4" />,
    slug: 'jackets',
  },
  {
    name: 'Gloves',
    icon: <Hand className="w-4 h-4" />,
    slug: 'gloves',
  },
];

const Categories = () => {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedCategory = searchParams.get('category') || 'all';

  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', value || 'all');
    router.push(`${pathName}?${params.toString()}`);
  };

  return (
    <div className="mt-8 grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-2 p-2 rounded-lg bg-gray-100  text-sm">
      {categories.map((category) => (
        <button
          key={category.slug}
          className={`flex items-center justify-center gap-2 cursor-pointer px-3 py-1.5 rounded-md ${
            category.slug === selectedCategory ? 'bg-white' : 'text-gray-500'
          }`}
          onClick={() => handleCategoryChange(category.slug)}>
          <p>{category.icon}</p>
          <p>{category.name}</p>
        </button>
      ))}
    </div>
  );
};

export default Categories;
