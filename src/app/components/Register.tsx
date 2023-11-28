

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { Slide, toast } from 'react-toastify'
import { useMutation } from 'react-query'
import axios, { AxiosError } from 'axios'
import { ErrorToastMsg, SuccessToastMsg } from './Hero'

const Register = ({ isLarge }: { isLarge: boolean }) => {

    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [disabled, setDisabled] = useState(true)
    // const [isLoading, setIsLoading] = useState(false)

    const verifyEmail = () => {
        if (!email || email.length < 1) {
            return setDisabled(true);
        }
        const verified = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(email);
        if (verified !== true) {
            setDisabled(true);
        } else {
            setDisabled(false);

        }
    }

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    }
    const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
    }

    // const handleSubmit = () => {


    // }

    const { mutate, isLoading } = useMutation(
        () => axios.post("/api/subscribe", { name, email }),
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
                console.log('subscribed');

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
        <div className='bg-[#429ffce6] w-full  md:w-11/12 md:rounded-2xl lg:w-4/5 mx-auto text-white mt-32 px-5 sm:px-7 relative pt-9 lg:pt-5 pb-32 lg:pb-6'>
            {/* <div className=' w-[350px] h-[350px] hidden lg:block rounded-full bg-[#c8deff33] -z-10 absolute  -top-24 -left-48'></div> */}
            <h2 className='font-bold text-2xl lg:text-4xl mb-5 lg:mb-3'>Sign Up For Early Access</h2>
            <p className='text-base'>Stay in the know. Get notified when we launch.</p>
            <div className='flex flex-col mt-5 lg:mt-3 gap-2'>
                <label className='text-base font-semibold' htmlFor="name">Name</label>
                <input onChange={handleNameChange} className='border w-11/12 lg:w-1/2  border-[#429FFC] focus:outline-none text-black focus:ring-2 focus:ring-[#429FFC] px-4 py-3 rounded-md' type="text" name="name" id="name" />
            </div>
            <div className='flex flex-col mt-5 lg:mt-3 gap-2'>
                <label className='text-base font-semibold' htmlFor="email">Email</label>
                <input onChange={handleEmailChange} className='border w-11/12 lg:w-1/2 border-[#429FFC] focus:outline-none text-black focus:ring-2 focus:ring-[#429FFC] px-4 py-3 rounded-md' type="text" name="email" id="email" />
            </div>
            <button disabled={disabled || !name} onClick={() => mutate()} className={`${(disabled && email.length > 0) ? "bg-[#B9E2FF]" : "bg-[#008AED]"} mt-16 lg:mt-6 px-7 py-2 flex  items-center justify-center cursor-pointer gap-2 rounded-lg`} type="submit">Submit {isLoading ? <span className='loader'></span> : ""}</button>
            <div className='absolute z-10 -right-3 lg:-right-7 xl:right-7 bottom-0'>
                <Image
                    src="/Register.svg"
                    alt="sign up"
                    width={imageWidth}
                    height={imageHeight}
                />
            </div>
        </div>
    )
}

export default Register