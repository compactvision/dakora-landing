import React from 'react';
import { motion } from "framer-motion";
import { 
    Zap, Shield, BarChart3, Bell, FileCheck, 
    Smartphone, Cloud, Lock, Headphones 
} from "lucide-react";

export default function Advantages() {
    const mainFeatures = [
        {
            icon: Zap,
            title: "Automatisation complète",
            description: "Génération automatique des quittances, relances, et rappels. Vous ne faites plus rien manuellement.",
            color: "from-amber-500 to-orange-500"
        },
        {
            icon: Smartphone,
            title: "App mobile locataires",
            description: "Vos locataires paient leur loyer, déclarent les incidents et communiquent avec vous directement depuis leur smartphone.",
            color: "from-blue-500 to-indigo-500"
        },
        {
            icon: BarChart3,
            title: "Tableau de bord intelligent",
            description: "Visualisez en temps réel la performance de chaque bien : rendement, charges, impayés.",
            color: "from-green-500 to-emerald-500"
        },
        {
            icon: FileCheck,
            title: "Documents conformes",
            description: "Modèles de baux, états des lieux, et courriers toujours à jour avec la législation.",
            color: "from-green-500 to-emerald-500"
        },
        {
            icon: Bell,
            title: "Alertes proactives",
            description: "Soyez prévenu avant qu'un problème n'arrive : fin de bail, révision de loyer, impayé.",
            color: "from-purple-500 to-pink-500"
        }
    ];

    const additionalFeatures = [
        { icon: Smartphone, label: "App gestionnaire" },
        { icon: Smartphone, label: "App locataires" },
        { icon: Cloud, label: "Données sécurisées" },
        { icon: Lock, label: "Chiffrement bancaire" },
        { icon: Headphones, label: "Support 7j/7" },
    ];

    return (
        <section id="avantages" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                        Pourquoi Dakora
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                        Tout ce dont vous avez besoin,{' '}
                        <span className="text-[#C9A227]">rien de superflu</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Une solution pensée par des professionnels de l'immobilier, 
                        pour des professionnels de l'immobilier.
                    </p>
                </motion.div>

                {/* Main Features Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {mainFeatures.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />
                            
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                                <feature.icon className="w-8 h-8 text-white" />
                            </div>
                            
                            <h3 className="text-2xl font-bold text-[#1E3A5F] mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#1E3A5F] rounded-3xl p-8 md:p-12"
                >
                    <div className="text-center mb-10">
                        <h3 className="text-2xl font-bold text-white mb-2">Et bien plus encore...</h3>
                        <p className="text-white/70">Des fonctionnalités pensées pour votre tranquillité</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {additionalFeatures.map((feature, index) => (
                            <motion.div
                                key={feature.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4">
                                    <feature.icon className="w-7 h-7 text-[#C9A227]" />
                                </div>
                                <span className="text-white font-medium">{feature.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}