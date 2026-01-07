import React from 'react';
import { motion } from "framer-motion";

export default function Partners() {
    const partners = [
        { name: "Century 21", logo: "C21" },
        { name: "RE/MAX", logo: "RE/MAX" },
        { name: "Orpi", logo: "ORPI" },
        { name: "ERA", logo: "ERA" },
        { name: "Laforêt", logo: "LF" },
        { name: "Guy Hoquet", logo: "GH" },
    ];

    return (
        <section className="py-20 bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <p className="text-gray-500 font-medium">
                        Ils nous font confiance pour gérer leur patrimoine
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={partner.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:border-[#C9A227]/30 group-hover:shadow-lg transition-all duration-300">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 group-hover:text-[#1E3A5F] transition-colors">
                                    {partner.logo}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <p className="text-[#1E3A5F] font-semibold">
                        + de <span className="text-[#C9A227]">500 agences</span> utilisent Dakora au quotidien
                    </p>
                </motion.div>
            </div>
        </section>
    );
}