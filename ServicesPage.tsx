import React from 'react';
import ServiceCard from '../components/ServiceCard';
import type { Service } from '../types';

const services: Service[] = [
    {
        title: "Basic Exterior Wash",
        description: "Perfect for a quick refresh and shine.",
        price: 50,
        imageUrl: "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        features: [
            "Hand wash & dry exterior",
            "Gentle wheel cleaning",
            "Tire shine application",
            "Streak-free window cleaning"
        ],
    },
    {
        title: "Full Detail Package",
        description: "The ultimate inside-and-out service for a complete top-to-bottom refresh.",
        price: 180,
        imageUrl: "https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        popular: true,
        features: [
            "Exterior hand wash, dry & tire shine",
            "Wheel cleaning",
            "Full interior vacuuming & wipe-down",
            "Carpet and seat shampoo & extraction",
            "Interior & exterior glass cleaned",
            "Odor neutralizer treatment"
        ],
    },
    {
        title: "Interior Detail",
        description: "Comprehensive care for your cabin to restore a fresh, comfortable, and spotless interior.",
        price: 120,
        imageUrl: "https://images.pexels.com/photos/17062973/pexels-photo-17062973/free-photo-of-a-steering-wheel-and-dashboard-of-a-car.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        features: [
            "Full interior vacuuming (carpets, mats, seats, trunk)",
            "Dashboard, vents, and console cleaned & dusted",
            "Carpet and floor mat shampoo & extraction",
            "Seat shampoo (cloth) or deep clean (leather/vinyl)",
            "Interior window cleaning (smudge-free finish)",
            "Odor neutralizer treatment"
        ],
    }
];

const ServicesPage: React.FC = () => {
    return (
        <main>
            <section id="services" className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Our Detailing Packages</h1>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                            Choose the perfect package to restore and protect your vehicle. Prices may vary based on vehicle size and condition.
                        </p>
                    </div>
                    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServicesPage;
