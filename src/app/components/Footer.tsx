import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Footer = ({ isMobile }: { isMobile: boolean }) => {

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
        <div className='mt-auto bg-white flex items-center justify-between pl-5 pr-5 md:pr-7 lg:pr-10 md:pl-12 py-7'>
            <Image src="/remus_logo.svg" alt='' width={logoWidth} height={logoHeight} />
            <div className=' flex items-center md:gap-6 gap-4 lg:gap-8'>
                <Link target='_blank' href={'https://www.linkedin.com/company/remus-ng/'} className='cursor-pointer'>
                    <Image src="/linkedIn.svg" alt='' width={iconSize} height={iconSize} />
                </Link>
                <Link target='_blank' href={''} className='cursor-pointer'>
                    <Image src="/facebook.svg" alt='' width={iconSize} height={iconSize} />
                </Link>
                <Link target='_blank' href={'mailto:info@remus.ng'} className='cursor-pointer'>
                    <Image src="/remus_email.svg" alt='' width={iconSize} height={iconSize} />
                </Link>
                <Link target='_blank' href={'https://www.instagram.com/theremus.ng/'} className='cursor-pointer'>
                    <Image src="/instagram.svg" alt='' width={iconSize} height={iconSize} />
                </Link>
                <Link target='_blank' href={'https://twitter.com/TheRemusNg'} className='cursor-pointer'>
                    <Image src="/x.svg" alt='' width={iconSize} height={iconSize} />
                </Link>
            </div>
        </div>
    )
}

export default Footer