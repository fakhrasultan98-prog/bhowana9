import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
      <Link href="/" className='text-red-500 p-6'>Home</Link>
      <Link href="/tasks" className='text-green-500 p-6'>Tasks</Link>
      <Link href="/adding" className='text-yellow-500 p-6'>Adding Tasks</Link>
    </div>
  )
}

export default Navbar
