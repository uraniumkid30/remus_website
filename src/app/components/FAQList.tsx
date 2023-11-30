import React from 'react'
import { FAQ } from '.'

const FAQList = () => {
    const faqs = [
        {
            id: 1,
            questiin: "How does Remus Work?",
            answer: `Remus simplifies your payment experience through our innovative Scan to Pay method. 
            To send or receive money,  open the Remus app, then simply scan the recipient's Remus QR code or present your own, confirm the transaction by inputting the amount and password, and you're done!
            The funds are securely transferred. Swift, Secure, and Hassle-Free`
        },
        {
            id: 2,
            questiin: " Is it safe to make transactions using QR codes?",
            answer: `Yes, making transactions using QR codes with Remus is absolutely safe. 
            Security is our top priority at Remus. Our transactions are fortified with the highest level of encryption, ensuring that every payment is secure and your financial information remains confidential. Additionally, our dedicated team works tirelessly to stay ahead of any potential risks, providing you with peace of mind every time you use Remus.
            You can trust Remus for secure and worry-free transactions.`
        },
        {
            id: 3,
            questiin: "Do I need a bank account to use the app?",
            answer: `No, you don't need a bank account to use the Remus app. Remus automatically generates a virtual bank account for its users, ensuring that everyone can enjoy the convenience of our app, whether or not they have a traditional bank account`
        },
        {
            id: 4,
            questiin: " How long does it take for a transaction to complete?",
            answer: `Transactions with Remus typically complete within a matter of seconds. Our streamlined Scan to Pay method ensures that your payments are processed swiftly, providing you with a seamless and efficient transaction experience.`
        },
        {
            id: 5,
            questiin: "Can I use the app on both Android and iOS devices?",
            answer: `Yes, you can use the Remus app on both Android and iOS devices! 
            We believe in accessibility for all users, regardless of their preferred mobile platform. Whether you're using an Android smartphone or an iPhone, you can enjoy the full range of Remus features, for a consistent and convenient payment experience across devices.`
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