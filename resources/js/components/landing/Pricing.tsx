import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

export default function Pricing() {
    const [annual, setAnnual] = useState(true);

    const plans = [
        {
            name: "Starter",
            description: "Idéal pour débuter avec quelques biens",
            price: annual ? 19 : 24,
            properties: "Jusqu'à 5 biens",
            features: [
                "Gestion locataires illimitée",
                "Quittances automatiques",
                "Tableau de bord basique",
                "Support email",
                "App mobile gestionnaire",
                "App mobile locataires"
            ],
            cta: "Commencer gratuitement",
            popular: false
        },
        {
            name: "Professional",
            description: "Pour les gestionnaires sérieux",
            price: annual ? 49 : 59,
            properties: "Jusqu'à 25 biens",
            features: [
                "Tout Starter +",
                "Documents juridiques inclus",
                "Relances automatiques",
                "Paiement loyer via app locataire",
                "Rapports financiers avancés",
                "Intégration comptable",
                "Support prioritaire"
            ],
            cta: "Essai gratuit 14 jours",
            popular: true
        },
        {
            name: "Enterprise",
            description: "Solution complète pour agences",
            price: annual ? 149 : 179,
            properties: "Biens illimités",
            features: [
                "Tout Professional +",
                "Multi-utilisateurs",
                "API personnalisée",
                "Formation dédiée",
                "Manager de compte dédié",
                "SLA garanti 99.9%"
            ],
            cta: "Contacter les ventes",
            popular: false
        }
    ];

    return (
        <section id="tarifs" className="py-24 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                        Tarifs transparents
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                        Un plan adapté à <span className="text-[#C9A227]">vos besoins</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                        Pas de frais cachés. Annulez à tout moment. 
                        Satisfait ou remboursé pendant 30 jours.
                    </p>

                    {/* Toggle */}
                    <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
                        <button
                            onClick={() => setAnnual(false)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                                !annual ? 'bg-white shadow text-[#1E3A5F]' : 'text-gray-600'
                            }`}
                        >
                            Mensuel
                        </button>
                        <button
                            onClick={() => setAnnual(true)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                                annual ? 'bg-white shadow text-[#1E3A5F]' : 'text-gray-600'
                            }`}
                        >
                            Annuel
                            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                                -20%
                            </span>
                        </button>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative bg-white rounded-3xl p-8 ${
                                plan.popular 
                                    ? 'border-2 border-[#C9A227] shadow-2xl scale-105' 
                                    : 'border border-gray-200 hover:shadow-xl'
                            } transition-shadow`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <div className="bg-[#C9A227] text-white text-sm font-semibold px-4 py-1 rounded-full flex items-center gap-1">
                                        <Sparkles className="w-4 h-4" />
                                        Plus populaire
                                    </div>
                                </div>
                            )}

                            <div className="text-center mb-8">
                                <h3 className="text-2xl font-bold text-[#1E3A5F] mb-2">{plan.name}</h3>
                                <p className="text-gray-500 mb-6">{plan.description}</p>
                                
                                <div className="flex items-end justify-center gap-1 mb-2">
                                    <span className="text-5xl font-bold text-[#1E3A5F]">${plan.price}</span>
                                    <span className="text-gray-500 mb-2">/mois</span>
                                </div>
                                <p className="text-sm text-[#C9A227] font-medium">{plan.properties}</p>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-gray-600">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button 
                                className={`w-full py-6 rounded-xl font-semibold ${
                                    plan.popular 
                                        ? 'bg-[#C9A227] hover:bg-[#B8922A] text-white' 
                                        : 'bg-[#1E3A5F] hover:bg-[#2D5A87] text-white'
                                }`}
                            >
                                {plan.cta}
                            </Button>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-12 text-gray-500"
                >
                    Tous les prix sont en USD. TVA applicable selon votre pays.
                </motion.p>
            </div>
        </section>
    );
}