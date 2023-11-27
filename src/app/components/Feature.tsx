import React from 'react'
import 'animate.css';


const Feature = ({ title, description, iconName, isLarge }: { title: string, description: string, iconName: string, isLarge: boolean }) => {

    return (
        <div className={`bg-[#F8FCFF]  ${isLarge ? 'px-4 py-3 w-[300px] rounded-2xl' : 'rounded-2xl px-3 py-5 w-11/12 md:w-3/5 mx-auto'} flex flex-row  shadow-[0px_0px_20.45271px_4.64834px_rgba(134,180,249,0.25)]`}>
            <img
                src={iconName}
                alt='icon'
                // width={24}
                // height={24}
                className='m-0 w-6 h-6 mt-1 mr-3 md:mr-5 xl:mr-2'
            />
            <div className='pt-0 '>
                <h2 className='text-base mt-0 mb-3 xl:mb-1 text-black font-bold'>{title}</h2>
                <p className='text-sm text-black'>{description}</p>
            </div>

        </div>
    )
}

export default Feature