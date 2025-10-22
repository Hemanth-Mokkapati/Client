import { Search } from 'lucide-react';

const NavSearch = () => {
  return (
    <div className="hidden sm:flex items-center gap-2 ring-1 ring-gray-200 px-2 py-1 rounded-md shadow-md">
      <Search className="w-5 h-5 text-gray-500" />
      <input type="text" placeholder="Search..." className="outline-0 text-gray-700 max-w-[150px] lg:max-w-[200px]" />
    </div>
  );
};

export default NavSearch;
