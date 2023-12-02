import React from 'react'
import Image from 'next/image'
import 'animate.css';


const Payments = ({ isLarge }: { isLarge: boolean }) => {

  let iconSize
  let smallerSize
  if (isLarge) {
    iconSize = 260
    smallerSize = 200
  } else {
    iconSize = 176
    smallerSize = 132
  }

  return (
    <div className=' px-5 sm:px-7 mt-16 lg:flex lg:gap-x-7 lg:items-center'>
      <div className='shrink-0 lg:mr-7 xl:mr-12'>
        <h2 className='lg:hidden text-4xl font-bold text-black'>Smart Payments, Faster Transactions</h2>
        <div className={`w-[${iconSize + 5}px] h-[${iconSize + 5}px] relative my-12 lg:my-0`}>
          <Image src="/barcode_wrapper.png" alt="Transaction image" width={iconSize} height={iconSize} className='mx-auto animate__animated animate__pulse animate__infinite animate__slow shrink-0 '></Image>
          <Image src="/barcode.png" alt="Transaction image" width={smallerSize} height={smallerSize} className='absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2  top-1/2  '></Image>
        </div>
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