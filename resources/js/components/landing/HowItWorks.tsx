import React from 'react';
import { motion } from "framer-motion";
import { UserPlus, Building, Settings, Rocket } from "lucide-react";

export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            icon: UserPlus,
            title: "Créez votre compte",
            description: "Inscription gratuite en 30 secondes. Aucune carte bancaire requise pour commencer."
        },
        {
            number: "02",
            icon: Building,
            title: "Ajoutez vos biens",
            description: "Importez vos propriétés et locataires en quelques clics. On vous guide étape par étape."
        },
        {
            number: "03",
            icon: Settings,
            title: "Configurez vos préférences",
            description: "Personnalisez les alertes, les modèles de documents et les automatisations selon vos besoins."
        },
        {
            number: "04",
            icon: Rocket,
            title: "Gérez sereinement",
            description: "Dakora travaille pour vous : quittances, relances, suivi... Tout est automatisé."
        }
    ];

    return (
        <section id="fonctionnement" className="py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                        Simple et rapide
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                        Prêt en <span className="text-[#C9A227]">4 étapes</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Pas de formation compliquée. Commencez à gérer vos biens 
                        efficacement dès aujourd'hui.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A227]/20 via-[#C9A227] to-[#C9A227]/20 -translate-y-1/2" />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="relative"
                            >
                                <div className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-shadow relative z-10">
                                    {/* Step Number */}
                                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#C9A227] rounded-2xl flex items-center justify-center shadow-lg">
                                        <span className="text-white font-bold">{step.number}</span>
                                    </div>

                                    <div className="pt-4">
                                        <div className="w-16 h-16 bg-[#1E3A5F]/5 rounded-2xl flex items-center justify-center mb-6">
                                            <step.icon className="w-8 h-8 text-[#1E3A5F]" />
                                        </div>
                                        
                                        <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}