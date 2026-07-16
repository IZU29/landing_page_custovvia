import React from 'react'
import BackToHome from './BackHome'

const DataPolicy = () => {
  return (
    <div className="">
        <div className="bg-[#155EEF] font-sans text-white p-8">
        <BackToHome />
        <h1 className="text-3xl font-semibold text-center my-4">Data Policy</h1>
        <p className=" w-[60%] m-auto text-center my-4 text-sm">This Data Privacy Notice provides a clear, concise summary of how Custovvia handles your personal data. It is intended to complement our full Privacy Policy.</p>
        <p className=" w-[60%] m-auto text-center text-sm">Effective Date: June 16, 2026 | Last Updated: June 16, 2026</p>
        </div>
        <div className="flex flex-row-reverse">
        <div className="p-4 ">
        <div className="">
            <h2 className="text-2xl text-[#155EEF] mb-4">What Data We Collect</h2>
            <div className="grid grid-cols-3">
                <div className="">
                    <h5 className="font-bold m-2">Data Type</h5>
                    <p className="m-2">Name & Email</p>
                    <p className="m-2">Company Information</p>
                    <p className="m-2">Usage & Activity Logs</p>
                    <p className="m-2">Payment Details</p>
                    <p className="m-2">Support Communications</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Purpose</h5>
                    <p className="m-2">Account creation, communication</p>
                    <p className="m-2">Service delivery, billing</p>
                    <p className="m-2">Platform improvement, security</p>
                    <p className="m-2">Billing (processed by third-party)</p>
                    <p className="m-2">Issue resolution</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Retention</h5>
                    <p className="m-2">Subscription + 12 months</p>
                    <p className="m-2">Subscription + 12 months</p>
                    <p className="m-2">24 months</p>
                    <p className="m-2">7 years (legal requirement)</p>
                    <p className="m-2">3 years</p>
                </div>
            </div>
        </div>
            <div className="">
            <p className="text-xl">Account Information:</p>
            <ul className="list-disc list-inside p-2">
                <li className="m-4">Full name, email address, job title, phone number</li>
                <li className="m-4">Company name, business registration details, billing address</li>
                <li className="m-4">Login credentials (passwords are encrypted and never stored in plain text)</li>
            </ul>
            </div>
            <div className="">                
                <h2 className="text-2xl text-[#155EEF] my-4">Who We Are</h2>
                <p className="">Custovvia is a B2B Customer Success Platform designed to help businesses manage customer relationships, track account health, improve retention, and drive long-term customer growth. Our platform serves businesses across Africa and globally, with a focus on fintechs, microfinance banks, and B2B SaaS companies.</p>
            </div>
            <div className="">                
                <h2 className="text-2xl text-[#155EEF] my-4">Who We Are</h2>
                <p className="">Custovvia is a B2B Customer Success Platform designed to help businesses manage customer relationships, track account health, improve retention, and drive long-term customer growth. Our platform serves businesses across Africa and globally, with a focus on fintechs, microfinance banks, and B2B SaaS companies.</p>
            </div>
            <div className="">                
                <h2 className="text-2xl text-[#155EEF] my-4">Who We Are</h2>
                <p className="">Custovvia is a B2B Customer Success Platform designed to help businesses manage customer relationships, track account health, improve retention, and drive long-term customer growth. Our platform serves businesses across Africa and globally, with a focus on fintechs, microfinance banks, and B2B SaaS companies.</p>
            </div>
            </div>
            <div className=""></div>
        </div>
    </div>
  )
}

export default DataPolicy
