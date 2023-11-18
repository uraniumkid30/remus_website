import React from 'react'
import { FAQ } from '.'

const FAQList = () => {
    const faqs = [
        {
            id: 1,
            questiin: "How does Remus Work?",
            answer: ""
        },
        {
            id: 2,
            questiin: " Is it safe to make transactions using QR codes?",
            answer: ""
        },
        {
            id: 3,
            questiin: "Do I need a bank account to use the app?",
            answer: ""
        },
        {
            id: 4,
            questiin: " How long does it take for a transaction to complete?",
            answer: ""
        },
        {
            id: 5,
            questiin: " Can I use the app on both Android and iOS devices?",
            answer: ""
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