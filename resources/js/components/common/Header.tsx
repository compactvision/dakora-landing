import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: "Avantages", href: "#avantages" },
        { label: "Comment ça marche", href: "#fonctionnement" },
        { label: "Tarifs", href: "#tarifs" },
        { label: "FAQ", href: "#faq" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A5F] to-[#2D5A87] rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">D</span>
                        </div>
                        <span className={`text-2xl font-semibold tracking-tight ${isScrolled ? 'text-[#1E3A5F]' : 'text-white'}`}>
                            Dakora
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className={`text-sm font-medium transition-colors hover:text-[#C9A227] ${
                                    isScrolled ? 'text-gray-600' : 'text-white/90'
                                }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Button
                            variant="ghost"
                            className={`font-medium ${isScrolled ? 'text-[#1E3A5F] hover:text-[#C9A227]' : 'text-white hover:text-[#C9A227]'}`}
                        >
                            Se connecter
                        </Button>
                        <Button className="bg-[#C9A227] hover:bg-[#B8922A] text-white font-medium px-6 rounded-full">
                            Essayer gratuitement
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className={isScrolled ? 'text-[#1E3A5F]' : 'text-white'} />
                        ) : (
                            <Menu className={isScrolled ? 'text-[#1E3A5F]' : 'text-white'} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t"
                    >
                        <div className="px-6 py-4 space-y-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="block text-gray-600 hover:text-[#C9A227] font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="pt-4 border-t space-y-3">
                                <Button variant="outline" className="w-full">Se connecter</Button>
                                <Button className="w-full bg-[#C9A227] hover:bg-[#B8922A]">
                                    Essayer gratuitement
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}