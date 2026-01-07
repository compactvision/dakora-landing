import React from 'react';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play, ArrowRight, Building2, Users, TrendingUp } from "lucide-react";

export default function Hero() {
    const stats = [
        { icon: Building2, value: "10,000+", label: "Propriétés gérées" },
        { icon: Users, value: "2,500+", label: "Gestionnaires actifs" },
        { icon: TrendingUp, value: "98%", label: "Satisfaction client" },
    ];

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] via-[#2D5A87] to-[#1E3A5F]" />
            
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl" />
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                            <span className="w-2 h-2 bg-[#C9A227] rounded-full animate-pulse" />
                            <span className="text-white/90 text-sm font-medium">
                                Nouveau : Intégration bancaire automatique
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                            Gérez votre patrimoine immobilier{' '}
                            <span className="text-[#C9A227]">simplement</span>
                        </h1>

                        <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-xl">
                            Dakora centralise la gestion de vos biens, locataires et finances 
                            en une seule plateforme intuitive. Avec une app mobile dédiée pour vos locataires.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-16">
                            <Button 
                                size="lg" 
                                className="bg-[#C9A227] hover:bg-[#B8922A] text-white font-semibold px-8 py-6 rounded-full text-lg group"
                            >
                                Essayer la démo gratuite
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button 
                                size="lg" 
                                variant="outline" 
                                className="border-white/30 text-white hover:bg-white/10 px-8 py-6 rounded-full text-lg"
                            >
                                <Play className="mr-2 w-5 h-5" />
                                Voir la vidéo
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    className="text-center sm:text-left"
                                >
                                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-white/60 text-sm">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Dashboard Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative">
                            {/* Main Dashboard Card */}
                            <div className="bg-white rounded-3xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                </div>
                                <div className="space-y-4">
                                    <div className="h-4 bg-gray-100 rounded-full w-3/4" />
                                    <div className="h-32 bg-gradient-to-br from-[#1E3A5F]/10 to-[#C9A227]/10 rounded-2xl" />
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="h-20 bg-gray-50 rounded-xl" />
                                        <div className="h-20 bg-gray-50 rounded-xl" />
                                        <div className="h-20 bg-gray-50 rounded-xl" />
                                    </div>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -top-8 -left-8 bg-white rounded-2xl shadow-xl p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500">Revenus ce mois</div>
                                        <div className="font-bold text-[#1E3A5F]">$24,500</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                                className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#C9A227]/20 rounded-full flex items-center justify-center">
                                        <Building2 className="w-5 h-5 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500">Propriétés</div>
                                        <div className="font-bold text-[#1E3A5F]">12 actives</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-white/50 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}