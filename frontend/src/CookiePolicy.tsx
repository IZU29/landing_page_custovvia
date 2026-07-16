import React from 'react'
import BackToHome from './BackHome'

const CookiePolicy = () => {
  return (
    <div className=''>
    <div className="">
      <div className="">
        <div className="">    
            <div className="bg-[#155EEF] font-sans text-white p-8">
                    <BackToHome />
                    <h1 className="text-3xl font-semibold text-center my-4">COOKIE NOTICE</h1>
                    <p className=" w-[60%] m-auto text-center my-4 text-sm">Cookies are small text files stored on your device when you visit our website or use our platform. They help us recognize you, remember your preferences, and understand how you interact with Custovvia.</p>
                    <p className=" w-[60%] m-auto text-center text-sm">Effective Date: June 16, 2026 | Last Updated: June 16, 2026</p>
            </div>            
            </div>
            <div className="p-4">
            <div className="">
            <h2 className="text-2xl text-[#155EEF] mb-4">Essential Cookies (Always Active)</h2>
            <p className="">These are necessary for the platform to function. You cannot opt out of these.</p>
            <div className="grid grid-cols-3">
                <div className="">
                    <h5 className="font-bold m-2">Cookie</h5>
                    <p className="m-2">session_id</p>
                    <p className="m-2">csrf_token</p>
                    <p className="m-2">auth_token</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Purpose</h5>
                    <p className="m-2">Keeps you logged in during your session</p>
                    <p className="m-2">Protects against cross-site request forgery</p>
                    <p className="m-2">Authenticates your account access</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Duration</h5>
                    <p className="m-2">Session</p>
                    <p className="m-2">Session</p>
                    <p className="m-2">30 days</p>
                </div>
            </div>
            </div>
            <div className="">
                <h2 className="text-2xl text-[#155EEF] mb-4">Analytics Cookies (Optional)</h2>
            <div className="grid grid-cols-3">
                <div className="">
                    <h5 className="font-bold m-2">Cookie</h5>
                    <p className="m-2">_ga (Google Analytics)</p>
                    <p className="m-2">_gid</p>
                    <p className="m-2">custovvia_session_data</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Purpose</h5>
                    <p className="m-2">Tracks page visits and feature usage</p>
                    <p className="m-2">Distinguishes users for analytics</p>
                    <p className="m-2">Records in-app feature interactions	</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Duration</h5>
                    <p className="m-2">2 years</p>
                    <p className="m-2">24 hours</p>
                    <p className="m-2">30 days</p>
                    
                </div>
            </div>
            </div>
            <div className="">
                <h2 className="text-2xl text-[#155EEF] mb-4"></h2>
            <div className="grid grid-cols-3">
                <div className="">
                    <h5 className="font-bold m-2">Cookie</h5>
                    <p className="m-2">ui_theme</p>
                    <p className="m-2">lang_preference</p>
                    <p className="m-2">dashboard_layout</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Purpose</h5>
                    <p className="m-2">Stores your light/dark mode preference</p>
                    <p className="m-2">Stores your language setting</p>
                    <p className="m-2">Remembers your dashboard configuration</p>
                </div>
                <div className="">
                    <h5 className="font-bold m-2">Duration</h5>
                    <p className="m-2">1 year</p>
                    <p className="m-2">1 year</p>
                    <p className="m-2">6 months</p>
                </div>
            </div>
            </div>
            <div className="">
                <h2 className="text-2xl text-[#155EEF] mb-4">Analytics Cookies (Optional)</h2>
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
        </div>
        </div>
        </div>
    </div>
  )
}

export default CookiePolicy
