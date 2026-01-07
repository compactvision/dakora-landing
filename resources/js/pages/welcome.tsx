import React from 'react';
import Header from '@/components/common/Header';
import Hero from "@/components/landing/Hero";
import Problems from "@/components/landing/Problems";
import Advantages from "@/components/landing/Advantages";
import MobileApp from "@/components/landing/MobileApp";
import HowItWorks from "@/components/landing/HowItWorks";
import Partners from "@/components/landing/Partners";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/common/Footer";
import { Head } from '@inertiajs/react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Head title='Accueil' />
            <Header />
            <Hero />
            <Problems />
            <Advantages />
            <MobileApp />
            <HowItWorks />
            <Partners />
            <Pricing />
            <Testimonials />
            <FAQ />
            <Footer />
        </div>
    );
}