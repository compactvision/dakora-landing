import React from 'react';
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
    const testimonials = [
        {
            name: "Marie Dupont",
            role: "Propriétaire bailleur",
            location: "Paris",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
            content: "Avant Dakora, je passais des heures sur mes tableaux Excel. Maintenant tout est automatisé. J'ai récupéré mes week-ends !",
            rating: 5,
            properties: "8 biens"
        },
        {
            name: "Jean-Pierre Martin",
            role: "Gestionnaire indépendant",
            location: "Lyon",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
            content: "Le suivi des impayés était mon cauchemar. Avec les alertes automatiques de Dakora, je n'ai plus aucun retard. Mes revenus ont augmenté de 15%.",
            rating: 5,
            properties: "23 biens"
        },
        {
            name: "Sophie Bernard",
            role: "Directrice d'agence",
            location: "Bordeaux",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
            content: "Nous avons équipé toute l'agence avec Dakora. L'interface est intuitive, même nos collaborateurs les moins à l'aise avec l'informatique l'ont adoptée.",
            rating: 5,
            properties: "150+ biens"
        }
    ];

    return (
        <section className="py-24 bg-[#1E3A5F]">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                        Témoignages
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Ce que nos clients <span className="text-[#C9A227]">disent de nous</span>
                    </h2>
                    <p className="text-xl text-white/70 max-w-2xl mx-auto">
                        Rejoignez des milliers de professionnels qui ont transformé 
                        leur gestion immobilière avec Dakora.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-3xl p-8 relative"
                        >
                            <Quote className="absolute top-6 right-6 w-10 h-10 text-[#C9A227]/20" />
                            
                            {/* Rating */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-[#C9A227] text-[#C9A227]" />
                                ))}
                            </div>

                            <p className="text-gray-700 text-lg leading-relaxed mb-8">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-[#1E3A5F]">{testimonial.name}</h4>
                                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                    <p className="text-[#C9A227] text-sm font-medium">{testimonial.properties}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16"
                >
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white">4.9/5</div>
                        <div className="text-white/60 text-sm">Note moyenne</div>
                    </div>
                    <div className="w-px h-12 bg-white/20 hidden md:block" />
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white">2,500+</div>
                        <div className="text-white/60 text-sm">Utilisateurs actifs</div>
                    </div>
                    <div className="w-px h-12 bg-white/20 hidden md:block" />
                    <div className="text-center">
                        <div className="text-4xl font-bold text-white">98%</div>
                        <div className="text-white/60 text-sm">Taux de satisfaction</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}