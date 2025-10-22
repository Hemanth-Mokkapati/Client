'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const Filter = () => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (filter: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', filter);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 mt-4">
      <p>Sort by:</p>
      <select
        name="sort"
        id="sort"
        onChange={(e) => handleFilterChange(e.target.value)}
        className="mr-2 ring-1 ring-gray-200 shadow-sm rounded-sm px-2 py-1 outline-none">
        <option value="new">Newest</option>
        <option value="old">Oldest</option>
        <option value="inc">Price: Low to High</option>
        <option value="dec">Price: High to Low</option>
      </select>
    </div>
  );
};

export default Filter;
