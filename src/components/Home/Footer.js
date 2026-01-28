import React from 'react'
import { FaTwitter, FaGithub, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: 'Product',
            links: ['Features', 'Pricing', 'API', 'Integrations']
        },
        {
            title: 'Resources',
            links: ['Documentation', 'Guides', 'Blog', 'Changelog']
        },
        {
            title: 'Company',
            links: ['About', 'Careers', 'Press', 'Contact']
        },
        {
            title: 'Legal',
            links: ['Privacy', 'Terms', 'Security', 'Cookies']
        }
    ];

    return (
        <footer className="border-t border-ink-100 mt-12">
            {/* Main footer */}
            <div className="container-wide py-12 md:py-16">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-12">

                    {/* Brand column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-ink-800 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold text-ink-800">Linkly</span>
                        </div>
                        <p className="text-sm text-ink-500 leading-relaxed max-w-xs mb-6">
                            Making links shorter, smarter, and more powerful. Trusted by thousands of users worldwide.
                        </p>

                        {/* Social links */}
                        <div className="flex gap-2">
                            {[
                                { icon: FaTwitter, label: 'Twitter' },
                                { icon: FaGithub, label: 'GitHub' },
                                { icon: FaLinkedinIn, label: 'LinkedIn' }
                            ].map(({ icon: Icon, label }) => (
                                <button
                                    key={label}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg text-ink-400 hover:text-ink-800 hover:bg-ink-50 transition-all duration-200"
                                    aria-label={label}
                                >
                                    <Icon className="w-4 h-4" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {footerLinks.map(({ title, links }) => (
                        <div key={title}>
                            <h4 className="text-sm font-semibold text-ink-800 mb-4">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <button className="text-sm text-ink-500 hover:text-ink-800 transition-colors">
                                            {link}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-ink-100">
                <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-ink-400">
                        © {currentYear} Linkly. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <button className="text-sm text-ink-400 hover:text-ink-600 transition-colors">
                            Privacy Policy
                        </button>
                        <button className="text-sm text-ink-400 hover:text-ink-600 transition-colors">
                            Terms of Service
                        </button>
                        <div className="flex items-center gap-1.5 text-sm text-ink-400">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            All systems operational
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer