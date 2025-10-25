import { Bell, Home } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import NavSearch from './NavSearch';
import ShoppingCartIcon from './ShoppingCartIcon';

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between border-b border-gray-300 pb-4">
      <Link href="/" className="flex items-center">
        <Image src={'/logo.png'} alt="logo" width={32} height={32} />
        <h1 className="hidden md:block  text-lg font-medium tracking-wider">TRENDSTORE.</h1>
      </Link>

      <div className="flex items-center gap-4 cursor-pointer">
        <NavSearch />

        <Link href={'/'}>
          <Home className="w-5 h-5 text-gray-600" />
        </Link>
        <Bell className="w-5 h-5 text-gray-600 " />

        <ShoppingCartIcon/>

        <Link href={'/login'} className="px-3 py-1 ring-1 ring-gray-200 rounded-xl shadow-md r">
          login
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
