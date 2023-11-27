import React from 'react'
import { FAQ } from '.'

const FAQList = () => {
    const faqs = [
        {
            id: 1,
            questiin: "How does Remus Work?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat"
        },
        {
            id: 2,
            questiin: " Is it safe to make transactions using QR codes?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat"
        },
        {
            id: 3,
            questiin: "Do I need a bank account to use the app?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat"
        },
        {
            id: 4,
            questiin: " How long does it take for a transaction to complete?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat"
        },
        {
            id: 5,
            questiin: " Can I use the app on both Android and iOS devices?",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat"
        },
    ]
    return (
        <div className='mx-auto md:w-4/5 lg:w-2/3'>
            {
                faqs.map(({ questiin, id, answer }) => (<FAQ key={id} answer={answer} question={questiin} />))
            }
        </div>
    )
}

export default FAQList