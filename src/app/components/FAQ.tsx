"use client"

import Image from 'next/image'
import React, { useState } from 'react'

const FAQ = ({ question, answer }: { question: string, answer: string }) => {
    const [open, setOpen] = useState(false)

    return (
        <div className='faq border cursor-pointer border-[#00000080] bg-opacity-30 bg-white rounded-lg p-5 mb-3 lg:mb-5'>
            <div onClick={() => setOpen(prev => !prev)} className='flex justify-between items-center'>
                <p className='text-sm lg:text-xl text-black '>{question}</p>
                <Image src={open ? "/minus.svg" : "/plus.svg"} alt='plus icon' width={20} height={20} />
            </div>
            {open && <div className='faq'>
                <p className='text-sm  mt-5 lg:text-lg text-black'>{answer}</p>
            </div>}
        </div>
    )
}

export default FAQ