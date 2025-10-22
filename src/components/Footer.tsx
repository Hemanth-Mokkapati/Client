import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    // <footer className="mt-12 p-8 rounded-xl bg-gray-800 text-white flex flex-col md:flex-row gap-8 md:gap-0 md:justify-between ">
    <footer className="mt-12 p-8 rounded-xl bg-gray-800 text-white grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8   ">
      <div className="flex flex-col justify-center  gap-4">
        <Link href="/" className="flex items-center gap-1">
          <Image src="/logo.png" alt="trendlama Logo" width={36} height={36} />
          <h1 className="text-lg font-medium tracking-wider">TRENDLAMA.</h1>
        </Link>
        <p className="text-xs text-gray-400">&copy; 2025 TrendLama.</p>
        <p className="text-xs text-gray-400">All rights reserved.</p>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start text-sm text-gray-500">
        <p className="text-amber-50">Links</p>
        <Link href="/">HomePage</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Terms of Service.</Link>
        <Link href="/">Privacy Policy.</Link>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start text-sm text-gray-500">
        <p className="text-amber-50">Links</p>
        <Link href="/">All Products</Link>
        <Link href="/">New Arrivals</Link>
        <Link href="/">Best Sellers</Link>
        <Link href="/">Sale</Link>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start text-sm text-gray-500">
        <p className="text-amber-50">Links</p>
        <Link href="/">About</Link>
        <Link href="/">Contact</Link>
        <Link href="/">Blog</Link>
        <Link href="/">Affiliate Program</Link>
      </div>
    </footer>
  );
};

export default Footer;
