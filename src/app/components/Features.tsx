import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { FadeIn, Feature, ScaleInOut } from '.'
import 'animate.css';



const Features = ({ isLarge }: { isLarge: boolean }) => {
    const [index, setIndex] = useState(0)

    let imageWidth
    let imageHeight
    if (isLarge) {
        imageWidth = 300
        imageHeight = 620
    } else {
        imageWidth = 212
        imageHeight = 460
    }

    const featureObj = [
        {
            title: 'Secure Payments',
            description: 'Your transactions are highly secured, ensuring you peace of mind with every payment.',
            iconName: '/secure.svg'
        },
        {
            title: 'Swift Transactions',
            description: 'Your payments are streamlined, and faster than ever,  with full support!',
            iconName: '/swift.svg'
        },
        {
            title: 'Seamless Transactions',
            description: 'Unlock effortlessly smooth and hassle free payments with our QR code technology!',
            iconName: '/seamless.svg'
        }
    ]

    useEffect(() => {
        const switchInterval = setInterval(() => {
            setIndex(prevIndex => (prevIndex + 1) % featureObj.length);
        }, 5000);

        return () => clearInterval(switchInterval);
    }, []);

    const currentFeature = featureObj[index];


    return (
        <div className='mt-32 px-5 sm:px-7 xl:w-[950px] xl:mx-auto xl:px-0'>
            <h2 className='text-black md:text-center md:text-3xl lg:text-4xl xl:text-[40px] lg:font-extrabold font-bold text-2xl mb-9'>The Exceptional Way to Move Money...</h2>
            <>
                {
                    isLarge && (
                        <div className='relative flex'>
                            <div className='absolute -left-5  top-7 xl:top-12'>
                                <FadeIn>
                                    <Feature
                                        isLarge={isLarge}
                                        key={featureObj[0].iconName}
                                        title={featureObj[0].title}
                                        description={featureObj[0].description}
                                        iconName={featureObj[0].iconName}
                                    />
                                </FadeIn>
                            </div>
                            <div className='absolute right-5  top-[40%]'>
                                <FadeIn>
                                    <Feature
                                        isLarge={isLarge}
                                        key={featureObj[1].iconName}
                                        title={featureObj[1].title}
                                        description={featureObj[1].description}
                                        iconName={featureObj[1].iconName}
                                    />
                                </FadeIn>
                            </div>
                            <div className='absolute -left-5 bottom-7 xl:bottom-20'>
                                <FadeIn>
                                    <Feature
                                        isLarge={isLarge}
                                        key={featureObj[2].iconName}
                                        title={featureObj[2].title}
                                        description={featureObj[2].description}
                                        iconName={featureObj[2].iconName}
                                    />
                                </FadeIn>
                            </div>
                            <div className='mt-7 relative mx-auto'>
                                <div className=' w-[350px] h-[350px] rounded-full bg-[#c8deff33] -z-10 absolute left-1/2 transform -translate-x-1/2'></div>
                                <Image src="/features_img.png" alt="Features image" width={imageWidth} height={imageHeight} className='mx-auto' />
                            </div>
                        </div>
                    )
                }
                {!isLarge && (
                    <>
                        <ScaleInOut>
                            <Feature
                                key={currentFeature.iconName}
                                title={currentFeature.title}
                                description={currentFeature.description}
                                iconName={currentFeature.iconName}
                                isLarge={isLarge}
                            />
                        </ScaleInOut>
                        <div className='mt-7 relative'>
                            <div className=' w-[350px] h-[350px] rounded-full bg-[#c8deff33] -z-10 absolute left-1/2 transform -translate-x-1/2'></div>
                            <Image src="/features_img.png" alt="Features image" width={212} height={460} className='mx-auto' />
                        </div>
                    </>
                )
                }
            </>

        </div>
    )
}

export default Features