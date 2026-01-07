import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Combien de temps faut-il pour configurer Dakora ?",
            answer: "La plupart de nos utilisateurs sont opérationnels en moins de 30 minutes. Notre assistant de configuration vous guide étape par étape, et vous pouvez importer vos données existantes en quelques clics depuis Excel ou d'autres logiciels."
        },
        {
            question: "Puis-je essayer Dakora gratuitement ?",
            answer: "Absolument ! Nous offrons un essai gratuit de 14 jours avec accès complet à toutes les fonctionnalités, sans engagement et sans carte bancaire. Vous pouvez ainsi tester la solution sur vos vrais biens."
        },
        {
            question: "Mes données sont-elles sécurisées ?",
            answer: "La sécurité est notre priorité absolue. Vos données sont chiffrées avec le même niveau de sécurité que les banques (AES-256), hébergées en Europe sur des serveurs certifiés ISO 27001, avec des sauvegardes quotidiennes automatiques."
        },
        {
            question: "Dakora est-il conforme à la législation française ?",
            answer: "Oui, tous nos modèles de documents (baux, quittances, états des lieux) sont rédigés par des juristes spécialisés et mis à jour automatiquement à chaque évolution législative. Vous êtes toujours en conformité."
        },
        {
            question: "Puis-je accéder à Dakora sur mobile ?",
            answer: "Oui ! Dakora dispose de deux applications mobiles : une pour vous (gestionnaire) pour gérer vos biens et revenus, et une pour vos locataires pour payer leur loyer, déclarer des incidents et communiquer avec vous. Les deux sont disponibles sur iOS et Android."
        },
        {
            question: "Que se passe-t-il si je veux annuler ?",
            answer: "Vous pouvez annuler votre abonnement à tout moment, sans frais ni pénalité. Vos données restent disponibles pendant 30 jours après l'annulation pour vous permettre de les exporter."
        },
        {
            question: "Proposez-vous un support technique ?",
            answer: "Notre équipe de support est disponible 7j/7 par chat, email et téléphone. Les clients Professional et Enterprise bénéficient d'un support prioritaire avec un temps de réponse garanti de moins de 2 heures."
        }
    ];

    return (
        <section id="faq" className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                        FAQ
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                        Questions <span className="text-[#C9A227]">fréquentes</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Tout ce que vous devez savoir avant de commencer
                    </p>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="border border-gray-200 rounded-2xl overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-semibold text-[#1E3A5F] pr-4">{faq.question}</span>
                                <ChevronDown 
                                    className={`w-5 h-5 text-[#C9A227] flex-shrink-0 transition-transform duration-300 ${
                                        openIndex === index ? 'rotate-180' : ''
                                    }`} 
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Contact CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <p className="text-gray-600 mb-4">
                        Vous avez d'autres questions ?
                    </p>
                    <Button 
                        variant="outline" 
                        className="border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white rounded-full px-8"
                    >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Contactez-nous
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}