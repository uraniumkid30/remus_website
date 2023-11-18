import Image from 'next/image'
import React from 'react'

const FAQ = ({ question, answer }: { question: string, answer: string }) => {
    return (
        <div className=' border border-[#00000080] bg-opacity-30 bg-white rounded-lg px-3 py-5 mb-3 lg:mb-5'>
            <div className='flex justify-between items-center'>
                <p className='text-sm lg:text-xl text-black '>{question}</p>
                <Image src="/plus.svg" alt='plus icon' width={20} height={20} />
            </div>
            <div></div>
        </div>
    )
}

export default FAQ