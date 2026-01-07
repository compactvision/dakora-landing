import React from 'react';
import { motion } from "framer-motion";
import { Smartphone, CreditCard, MessageSquare, Wrench, FileText, Bell, QrCode, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MobileApp() {
    const tenantFeatures = [
        {
            icon: CreditCard,
            title: "Paiement simplifié",
            description: "Payez le loyer en un clic par carte, virement ou prélèvement automatique"
        },
        {
            icon: Wrench,
            title: "Déclaration d'incidents",
            description: "Signalez un problème avec photo, l'équipe intervient rapidement"
        },
        {
            icon: MessageSquare,
            title: "Chat direct",
            description: "Communiquez avec votre gestionnaire en temps réel"
        },
        {
            icon: FileText,
            title: "Documents accessibles",
            description: "Consultez votre bail, quittances et tous vos documents 24/7"
        },
        {
            icon: Bell,
            title: "Notifications",
            description: "Rappels de loyer, réponses aux demandes, alertes importantes"
        },
        {
            icon: QrCode,
            title: "Accès simplifié",
            description: "Code QR pour ouvrir les portes, réserver les espaces communs"
        }
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block text-[#C9A227] font-semibold text-sm tracking-wider uppercase mb-4">
                            Application mobile locataires
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-6">
                            Une expérience moderne{' '}
                            <span className="text-[#C9A227]">pour vos locataires</span>
                        </h2>
                        <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                            Offrez à vos locataires une application mobile intuitive qui 
                            simplifie leur quotidien et améliore la communication. 
                            Des locataires satisfaits = moins de turnover.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-6 mb-10">
                            {tenantFeatures.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="w-12 h-12 bg-[#1E3A5F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <feature.icon className="w-6 h-6 text-[#1E3A5F]" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-[#1E3A5F] mb-1">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button className="bg-[#1E3A5F] hover:bg-[#2D5A87] text-white font-semibold px-6 rounded-full">
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                                </svg>
                                App Store
                            </Button>
                            <Button variant="outline" className="border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-white font-semibold px-6 rounded-full">
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                                </svg>
                                Google Play
                            </Button>
                        </div>
                    </motion.div>

                    {/* Phone Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative mx-auto w-[300px] h-[600px]">
                            {/* Phone Frame */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A5F] to-[#2D5A87] rounded-[3rem] shadow-2xl p-3">
                                <div className="bg-white rounded-[2.5rem] h-full overflow-hidden">
                                    {/* Status Bar */}
                                    <div className="bg-[#1E3A5F] h-12 rounded-t-[2.5rem] flex items-center justify-between px-6">
                                        <span className="text-white text-xs font-medium">9:41</span>
                                        <div className="flex gap-1">
                                            <div className="w-1 h-1 bg-white rounded-full"></div>
                                            <div className="w-1 h-1 bg-white rounded-full"></div>
                                            <div className="w-1 h-1 bg-white rounded-full"></div>
                                        </div>
                                    </div>

                                    {/* App Content */}
                                    <div className="p-4 space-y-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-[#1E3A5F] mb-1">Bonjour Sarah 👋</h3>
                                            <p className="text-xs text-gray-500">Appartement 3B, 45 Rue de Paris</p>
                                        </div>

                                        {/* Loyer Card */}
                                        <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2D5A87] rounded-2xl p-4 text-white">
                                            <p className="text-xs opacity-80 mb-1">Prochain loyer</p>
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <p className="text-2xl font-bold">$850.00</p>
                                                    <p className="text-xs opacity-80">Dû le 1er Janvier</p>
                                                </div>
                                                <Button size="sm" className="bg-[#C9A227] hover:bg-[#B8922A] text-white text-xs rounded-full">
                                                    Payer
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Quick Actions */}
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="bg-gray-50 rounded-xl p-3 text-center">
                                                <Wrench className="w-5 h-5 mx-auto mb-1 text-[#1E3A5F]" />
                                                <p className="text-[9px] text-gray-600">Incident</p>
                                            </div>
                                            <div className="bg-gray-50 rounded-xl p-3 text-center">
                                                <MessageSquare className="w-5 h-5 mx-auto mb-1 text-[#1E3A5F]" />
                                                <p className="text-[9px] text-gray-600">Messages</p>
                                            </div>
                                            <div className="bg-gray-50 rounded-xl p-3 text-center">
                                                <FileText className="w-5 h-5 mx-auto mb-1 text-[#1E3A5F]" />
                                                <p className="text-[9px] text-gray-600">Documents</p>
                                            </div>
                                        </div>

                                        {/* Recent Activity */}
                                        <div>
                                            <p className="text-xs font-semibold text-gray-700 mb-2">Activité récente</p>
                                            <div className="space-y-2">
                                                <div className="flex gap-2 items-center">
                                                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                                        <CreditCard className="w-4 h-4 text-green-600" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-xs font-medium text-gray-700">Loyer payé</p>
                                                        <p className="text-[9px] text-gray-400">Il y a 2 jours</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2 items-center">
                                                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                                        <MessageSquare className="w-4 h-4 text-blue-600" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-xs font-medium text-gray-700">Nouveau message</p>
                                                        <p className="text-[9px] text-gray-400">Il y a 1 semaine</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -right-8 top-20 bg-white rounded-2xl shadow-xl p-3 w-24"
                            >
                                <Bell className="w-5 h-5 text-[#C9A227] mb-1" />
                                <p className="text-[8px] text-gray-600">Rappel loyer</p>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                                className="absolute -left-8 bottom-32 bg-white rounded-2xl shadow-xl p-3 w-24"
                            >
                                <Wrench className="w-5 h-5 text-[#1E3A5F] mb-1" />
                                <p className="text-[8px] text-gray-600">Incident résolu</p>
                            </motion.div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#C9A227]/10 rounded-full blur-3xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}