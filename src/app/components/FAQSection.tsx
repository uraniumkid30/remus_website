import React from 'react'
import { FAQList } from '.'

const FAQ = () => {
    return (
        <div className='mt-24 lg:mt-40 px-5 sm:px-7 relative '>
            <div className='md:hidden w-[317px] h-[317px] rounded-full bg-[#c8deff33] -z-10 absolute -left-10 top-10'></div>
            <h2 className='text-black text-2xl font-bold lg:font-extrabold lg:text-4xl mb-7 text-center'>Frequently Asked Questions</h2>
            <FAQList />
        </div>
    )
}

export default FAQ