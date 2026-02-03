import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Navlink from '@/components/navbar/navlink'

const Navbar = () => {
  return (
    <div className="fixed top-0 w-full bg-white shadow-sm z-20">
      <nav className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={120} height={40} priority={true} />
        </Link>
        <Navlink />
      </nav>
    </div>
  )
}

export default Navbar