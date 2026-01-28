import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-ink-100/50">
            <nav className="container-wide py-4">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group"
                    >
                        <div className="w-8 h-8 bg-ink-800 rounded-lg flex items-center justify-center group-hover:bg-ink-700 transition-colors">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                        </div>
                        <span className="text-lg font-semibold text-ink-800">Linkly</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {['Features', 'Pricing', 'Resources'].map((item) => (
                            <Link
                                key={item}
                                to={`/${item.toLowerCase()}`}
                                className="px-4 py-2 text-sm font-medium text-ink-500 hover:text-ink-800 rounded-lg hover:bg-ink-50 transition-all duration-200"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Auth */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/login">
                            <button className="btn btn-ghost btn-md">
                                Log in
                            </button>
                        </Link>
                        <Link to="/register">
                            <button className="btn btn-primary btn-md">
                                Start free
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-ink-600 hover:bg-ink-50 transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pt-4 border-t border-ink-100 animate-fade-in">
                        <div className="space-y-1">
                            {['Features', 'Pricing', 'Resources'].map((item) => (
                                <Link
                                    key={item}
                                    to={`/${item.toLowerCase()}`}
                                    className="block px-4 py-3 text-ink-600 hover:text-ink-900 hover:bg-ink-50 rounded-xl transition-all"
                                >
                                    {item}
                                </Link>
                            ))}
                            <div className="pt-4 space-y-2">
                                <Link to="/login" className="block">
                                    <button className="btn btn-secondary btn-lg w-full">Log in</button>
                                </Link>
                                <Link to="/register" className="block">
                                    <button className="btn btn-primary btn-lg w-full">Start free</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Navbar;