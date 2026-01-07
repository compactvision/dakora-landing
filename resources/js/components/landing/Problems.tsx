import React from 'react';
import { motion } from "framer-motion";
import { AlertTriangle, Clock, FileX, Calculator, Users, Ban } from "lucide-react";

export default function Problems() {
    const problems = [
        {
            icon: Clock,
            title: "Perte de temps énorme",
            description: "Des heures passées sur des tableurs Excel et des documents papier dispersés"
        },
        {
            icon: FileX,
            title: "Documents introuvables",
            description: "Baux, quittances, états des lieux... impossible de retrouver rapidement ce qu'il vous faut"
        },
        {
            icon: Calculator,
            title: "Erreurs de calcul",
            description: "Loyers mal calculés, charges oubliées, régularisations approximatives"
        },
        {
            icon: Users,
            title: "Suivi locataires chaotique",
            description: "Relances oubliées, impayés qui s'accumulent, communication difficile"
        },
        {
            icon: AlertTriangle,
            title: "Risques juridiques",
            description: "Documents non conformes, délais légaux non respectés, litiges évitables"
        },
        {
            icon: Ban,
            title: "Manque de visibilité",
            description: "Aucune vue d'ensemble sur la rentabilité réelle de vos investissements"
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-red-500 font-semibold text-sm tracking-wider uppercase mb-4">
                        Sans outil adapté
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                        Les problèmes que vous connaissez <br className="hidden md:block" />
                        <span className="text-red-500">trop bien</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Gérer un parc immobilier sans le bon outil, c'est naviguer à l'aveugle 
                        et perdre de l'argent chaque jour.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={problem.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
                            <div className="relative">
                                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <problem.icon className="w-7 h-7 text-red-500" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">
                                    {problem.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {problem.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}