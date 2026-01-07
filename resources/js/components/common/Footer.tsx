import React from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

export default function Footer() {
    const footerLinks = {
        Produit: ["Fonctionnalités", "Tarifs", "Intégrations", "Mises à jour", "Roadmap"],
        Ressources: ["Blog", "Guides", "Webinaires", "Aide", "API"],
        Entreprise: ["À propos", "Carrières", "Presse", "Partenaires", "Contact"],
        Légal: ["Confidentialité", "CGU", "Mentions légales", "Cookies", "RGPD"]
    };

    const socialLinks = [
        { icon: Linkedin, href: "#" },
        { icon: Twitter, href: "#" },
        { icon: Facebook, href: "#" },
        { icon: Instagram, href: "#" }
    ];

    return (
        <footer className="bg-[#0F1F2E] text-white">
            {/* CTA Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-[#1E3A5F] to-[#2D5A87] rounded-3xl p-8 md:p-12 text-center"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Prêt à simplifier votre gestion immobilière ?
                        </h2>
                        <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
                            Rejoignez plus de 2,500 professionnels qui font confiance à Dakora. 
                            Essai gratuit de 14 jours, sans engagement.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button 
                                size="lg" 
                                className="bg-[#C9A227] hover:bg-[#B8922A] text-white font-semibold px-8 rounded-full"
                            >
                                Démarrer gratuitement
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button 
                                size="lg" 
                                variant="outline" 
                                className="border-white/30 text-white hover:bg-white/10 px-8 rounded-full"
                            >
                                Demander une démo
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#C9A227] to-[#B8922A] rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-xl">D</span>
                            </div>
                            <span className="text-2xl font-semibold">Dakora</span>
                        </div>
                        <p className="text-white/60 mb-6 leading-relaxed">
                            La solution complète pour gérer votre patrimoine immobilier 
                            en toute sérénité.
                        </p>
                        
                        {/* Newsletter */}
                        <div className="space-y-3">
                            <p className="text-sm font-medium">Restez informé</p>
                            <div className="flex gap-2">
                                <Input 
                                    placeholder="Votre email" 
                                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-full"
                                />
                                <Button className="bg-[#C9A227] hover:bg-[#B8922A] rounded-full px-4">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-semibold mb-4">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a 
                                            href="#" 
                                            className="text-white/60 hover:text-[#C9A227] transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Contact Info */}
                <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
                    <div className="flex items-center gap-2 text-white/60">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">contact@dakora.com</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/60">
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">+33 1 23 45 67 89</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/60">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Paris, France</span>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-white/40 text-sm">
                            © 2024 Dakora. Tous droits réservés.
                        </p>
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social, index) => (
                                <a 
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A227] transition-colors"
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}