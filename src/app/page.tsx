"use client"

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { QueryClient, QueryClientProvider } from 'react-query';
import { FAQSection, Features, Footer, Hero, Payments, Register, Reveal } from './components'

// Create a new instance of QueryClient
const queryClient = new QueryClient()

export default function Home() {

  const [windowWidth, setWindowWidth] = useState(0);
  // const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    // Function to update window dimensions
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      // setWindowHeight(window.innerHeight);
    };

    // Initial window dimensions
    setWindowWidth(window.innerWidth);
    // setWindowHeight(window.innerHeight);

    // Event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Example usage
  const isMobile = windowWidth < 768;
  const isLarge = windowWidth > 1023;



  return (
    <QueryClientProvider client={queryClient}>
      <main className="relative w-full  min-h-screen items-center overflow-x-hidden">
        <div className='md:w-[957px] md:h-[957px] lg:w-[780px] lg:h-[780px] xl:w-[957px] xl:h-[957px] w-[380px] h-[380px] rounded-full bg-[#c8deff33] -z-10 absolute top-28  -right-48 md:-top-64 md:-right-20 xl:-top-64 xl:-right-20 lg:-top-32 lg:-right-20'></div>
        <main className=" overflow-x-hidden  p-0 lg:container relative mx-auto w-full  min-h-screen items-center">
          <div className='h-full flex flex-col '>
            <div className="mt-9 px-5 sm:px-7">
              <Image src="/full_logo_with_tagline.svg" alt='remus logo' width={92} height={74} />
            </div>
            <Reveal>
              <Hero windowWidth={windowWidth} />
            </Reveal>
            <Reveal>
              <Payments isLarge={isLarge} />
            </Reveal>
            <Reveal>
              <Features isLarge={isLarge} />
            </Reveal>
            <Reveal>
              <Register isLarge={isLarge} />
            </Reveal>
            <Reveal>
              <FAQSection />
            </Reveal>
            <div className='h-24'></div>
          </div>
        </main>
        <Footer isMobile={isMobile} />
      </main>
    </QueryClientProvider>
  )
}
