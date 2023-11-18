import React from 'react'
import Image from 'next/image'


const Footer = ({ isMobile }: { isMobile: boolean }) => {
    console.log(isMobile);

    let iconSize
    let logoWidth
    let logoHeight
    if (isMobile) {
        iconSize = 20
        logoHeight = 23
        logoWidth = 97
    } else {
        iconSize = 24
        logoHeight = 32
        logoWidth = 135
    }

    return (
        <div className='mt-auto bg-white flex items-center justify-between pl-5 pr-2 md:pr-7 md:pl-12 py-7'>
            <Image src="/remus_logo.png" alt='' width={logoWidth} height={logoHeight} />
            <div className=' flex gap-6'>
                <Image src="/linkedIn.svg" alt='' width={iconSize} height={iconSize} />
                <Image src="/facebook.svg" alt='' width={iconSize} height={iconSize} />
                <Image src="/remus_email.svg" alt='' width={iconSize} height={iconSize} />
                <Image src="/instagram.svg" alt='' width={iconSize} height={iconSize} />
                <Image src="/x.svg" alt='' width={iconSize} height={iconSize} />
            </div>
        </div>
    )
}

export default Footer