import React, { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { Slide, toast } from 'react-toastify';
import { useMutation } from 'react-query';
import axios, { AxiosError } from 'axios';

export const SuccessToastMsg = (): ReactNode => {
    return (
        <div className='flex gap-3 items-center justify-center'>
            <Image src="/success_toast.svg" alt="toast image" width={50} height={50} className='' />
            <p>Awesome! You’ve been added to the waitlist.</p>

        </div>
    )
}

export const ErrorToastMsg = ({ errorMessage }: { errorMessage: string; }) => {
    let message = '';
    if (!errorMessage) {
        message = "Oops! Something went wrong, Please try again."
    } else {
        message = errorMessage
    }
    return (
        <div className='flex gap-3 bg-red-200 items-center justify-center'>
            <Image src="/error_toast.svg" alt="toast image" width={50} height={50} className='' />
            <p className='text-[#FF1111] tracking-wider font-bold'>{message}</p>

        </div>
    )
}


const Hero = ({ windowWidth }: { windowWidth: number }) => {
    const medium = windowWidth >= 650 && windowWidth < 1024

    const [email, setEmail] = useState('')
    const [disabled, setDisabled] = useState(true)

    const verifyEmail = () => {
        if (!email || email.length < 1) {
            return setDisabled(true);
        }
        const verified = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email);
        if (verified === true) {
            setDisabled(false);
        } else {
            setDisabled(true);

        }
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    }

    const { mutate, isLoading } = useMutation(
        () => axios.post("/api/subscribe", { email }),
        {
            onSuccess: ({ data }) => {
                console.log(data.message);
                toast(SuccessToastMsg, {
                    toastId: "register_success",
                    position: "top-center",
                    transition: Slide,
                    autoClose: 3000,
                    hideProgressBar: true,
                    draggable: true,
                    theme: "light",
                });

            },
            onError: (error: any) => {
                console.log(error.response.data.message);
                const message = error.response.data.message;
                toast(<ErrorToastMsg errorMessage={message} />, {
                    toastId: "register_fail",
                    transition: Slide,
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: true,
                    draggable: true,
                    theme: "light",
                    pauseOnHover: false,
                    className: 'bg-red-200'
                });
            },
        }
    );

    useEffect(() => {
        verifyEmail()
    }, [email])


    let inputBoxStyle
    let inputStyle
    let inputButtonStyle

    if (medium) {
        inputBoxStyle = `flex-row gap-3`;
        inputStyle = `w-2/3 flex-grow`;
        inputButtonStyle = `w-1/2`
    } else if (windowWidth < 650) {
        inputBoxStyle = `flex-col`;
    } else {
        inputStyle = `flex-1`;
        inputButtonStyle = ``
    }

    return (
        <div className="px-5 sm:px-7 flex w-full lg:-mt-10 flex-col lg:flex-row">
            <div className='flex-1 flex justify-center flex-col '>
                <h2 className='text-black font-extrabold leading-relaxed mt-5 xl:mt-0 text-5xl'>Scan. <br className='sm:hidden' /> Pay. <br className='sm:hidden' /> Seamlessly.</h2>
                <p className='text-base w-full sm:w-3/4'>Redefine the way you move money with Remus. Experience
                    lightning-fast transactions with the power of a simple scan.
                </p>
                <h2 className='mt-12 mb-5  text-[#008AED] font-bold text-lg'>Be the first to know</h2>
                <div className={`flex w-full ${inputBoxStyle}`}>
                    <input type="email" placeholder='Your email' onChange={handleChange} className={`bg-[#c8deff80] py-4 flex rounded-xl lg:rounded-r-none lg:rounded-l-md mb-3 md:mb-0 px-4 focus:outline-none focus:ring-1 focus:ring-transparent ${inputStyle}`} />
                    <button disabled={disabled} onClick={() => mutate()} className={`${(disabled && email.length > 0) ? "bg-[#B9E2FF]" : "bg-[#008AED]"} gap-2 flex items-center justify-center cursor-pointer  w-full sm:w-1/2 lg:w-fit lg:px-9 rounded-xl lg:rounded-l-none lg:rounded-r-xl text-white font-semibold text-lg py-4  ${inputButtonStyle}`}>Submit {isLoading ? <span className='loader'></span> : ""}</button>
                </div>
            </div>
            <div className='mt-14 lg:mt-0 flex relative justify-center flex-1'>
                <div className='md:hidden w-[410px] h-[410px] rounded-full bg-[#c8deff33] -z-10 absolute  top-3 -left-20'></div>
                <Image src="/credit-female.png" alt="Hero image" width={62} height={27} className='left-moving-div mr-3 self-start' />
                <Image src="/hero.png" alt="Hero image" width={270} height={650} className='' />
                <Image src="/debit-male.png" alt="Hero image" width={62} height={27} className='ml-0 self-end right-moving-div' />
            </div>
        </div>
    )
}

export default Hero