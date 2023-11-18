import React from 'react'
import 'animate.css';


const Feature = ({ title, description, iconName, isLarge }: { title: string, description: string, iconName: string, isLarge: boolean }) => {

    return (
        <div className={`bg-[#F8FCFF]  ${isLarge ? 'px-2 py-3 w-[300px]' : 'animate__zoomIn animate__animated  animate__slow px-3 py-5 w-11/12 md:w-3/5 mx-auto'} flex flex-row rounded-2xl shadow-[0px_0px_20.45271px_4.64834px_rgba(134,180,249,0.25)]`}>
            <img
                src={iconName}
                alt='icon'
                // width={24}
                // height={24}
                className='m-0 w-6 h-6 mr-3 md:mr-5 xl:mr-2'
            />
            <div className='pt-0 '>
                <h2 className='text-base mt-0 mb-3 xl:mb-1 text-black font-bold'>{title}</h2>
                <p>{description}</p>
            </div>

        </div>
    )
}

export default Feature