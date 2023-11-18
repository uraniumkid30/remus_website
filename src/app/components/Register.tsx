import React from 'react'
import Image from 'next/image'

const Register = ({ isLarge }: { isLarge: boolean }) => {

    let imageWidth
    let imageHeight
    if (isLarge) {
        imageWidth = 420
        imageHeight = 760
    } else {
        imageWidth = 212
        imageHeight = 350
    }

    return (
        <div className='bg-[#429ffce6] w-full md:w-11/12 md:rounded-2xl lg:w-4/5 mx-auto text-white mt-20 px-5 sm:px-7 relative pt-9 lg:pt-5 pb-32 lg:pb-6'>
            <h2 className='font-bold text-2xl lg:text-4xl mb-5 lg:mb-3'>Sign Up For Early Access</h2>
            <p className='text-base'>Stay in the know. Get notified when we launch.</p>
            <div className='flex flex-col mt-5 lg:mt-3 gap-2'>
                <label className='text-base font-semibold' htmlFor="name">Name</label>
                <input className='border w-11/12 lg:w-1/2  border-[#429FFC] focus:outline-none text-black focus:ring-2 focus:ring-[#429FFC] px-4 py-3 rounded-md' type="text" name="name" id="name" />
            </div>
            <div className='flex flex-col mt-5 lg:mt-3 gap-2'>
                <label className='text-base font-semibold' htmlFor="email">Email</label>
                <input className='border w-11/12 lg:w-1/2 border-[#429FFC] focus:outline-none text-black focus:ring-2 focus:ring-[#429FFC] px-4 py-3 rounded-md' type="text" name="email" id="email" />
            </div>
            <button className='mt-16 lg:mt-6 px-6 py-3 rounded-lg bg-[#008AED]' type="submit">Submit</button>
            <div className='absolute z-10 right-1 lg:right-7 xl:right-12 bottom-0'>
                <Image
                    src="/signup_img.png"
                    alt="sign up"
                    width={imageWidth}
                    height={imageHeight}
                />
            </div>
        </div>
    )
}

export default Register