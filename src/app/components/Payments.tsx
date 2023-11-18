import React from 'react'
import Image from 'next/image'
import 'animate.css';


const Payments = ({ isLarge }: { isLarge: boolean }) => {

  let iconSize
  if (isLarge) {
    iconSize = 325
  } else {
    iconSize = 188
  }

  return (
    <div className=' px-5 sm:px-7 mt-16 lg:flex lg:gap-x-7 lg:items-center'>
      <div className='shrink-0'>
        <h2 className='lg:hidden text-4xl font-bold text-black'>Smart Payments, Faster Transactions</h2>
        <Image src="/transaction.png" alt="Transaction image" width={iconSize} height={iconSize} className='mx-auto animate__animated animate__pulse animate__infinite animate__slow shrink-0 '></Image>
      </div>
      <div>
        <h2 className='hidden lg:block text-4xl font-bold mb-5 xl:text-[40px] xl:font-extrabold text-black'>Smart Payments, Faster Transactions</h2>
        <p className='text-lg xl:w-4/5'>Our QR code technology and dedicated team collaborate seamlessly to redefine your payment experience. You&apos;re not just making fast transactions, you&apos;re choosing a smarter way to pay.</p>
        <p className='text-lg xl:w-4/5 mt-5'>Whether you&apos;re tech-savvy with a smartphone or you prefer the regular payment approach, Remus is your go-to solution. We&apos;re here for everyone!</p>
      </div>
    </div>
  )
}

export default Payments