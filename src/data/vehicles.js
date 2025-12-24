// Vehicle images from assets
import car1 from '../assets/Screenshot from 2025-12-24 01-02-56.png';
import car2 from '../assets/Screenshot from 2025-12-24 01-03-01.png';
import car3 from '../assets/Screenshot from 2025-12-24 01-03-05.png';
import car4 from '../assets/Screenshot from 2025-12-24 01-03-10.png';
import car5 from '../assets/Screenshot from 2025-12-24 01-03-14.png';

export const vehicles = [
    {
        id: 1,
        name: 'GT-R R35',
        brand: 'Nissan',
        category: 'Sports',
        image: car1,
        gallery: [car1, car2, car3],
        pricePerDay: 599,
        description: 'The legendary Nissan GT-R R35, a masterpiece of Japanese engineering that redefines what a supercar can be. With its twin-turbocharged V6 engine and advanced all-wheel-drive system, this iconic machine delivers exhilarating performance on every drive.',
        specs: {
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol',
            power: '565 HP',
            engine: '3.8L Twin-Turbo V6',
            topSpeed: '315 km/h',
            acceleration: '2.9s (0-100)',
            drivetrain: 'AWD',
        },
        features: [
            'Launch Control',
            'Bose Premium Audio',
            'Carbon Fiber Interior',
            'Track Mode',
            'Premium Leather Seats',
            'Navigation System',
        ],
    },
    {
        id: 2,
        name: 'GT-R Nismo',
        brand: 'Nissan',
        category: 'Performance',
        image: car2,
        gallery: [car2, car1, car4],
        pricePerDay: 799,
        description: 'The ultimate expression of GT-R performance. The Nismo edition features exclusive aerodynamic enhancements, increased power output, and track-tuned suspension for those who demand nothing but the absolute best.',
        specs: {
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol',
            power: '600 HP',
            engine: '3.8L Twin-Turbo V6',
            topSpeed: '330 km/h',
            acceleration: '2.5s (0-100)',
            drivetrain: 'AWD',
        },
        features: [
            'Nismo Exclusive Bodykit',
            'Carbon Ceramic Brakes',
            'Recaro Racing Seats',
            'Titanium Exhaust',
            'Track Data Recorder',
            'Enhanced Cooling System',
        ],
    },
    {
        id: 3,
        name: 'GT-R Premium',
        brand: 'Nissan',
        category: 'Luxury',
        image: car3,
        gallery: [car3, car4, car5],
        pricePerDay: 649,
        description: 'Combining supercar performance with everyday luxury, the GT-R Premium edition offers a refined driving experience without compromising on thrills. Perfect for those who appreciate both speed and sophistication.',
        specs: {
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol',
            power: '565 HP',
            engine: '3.8L Twin-Turbo V6',
            topSpeed: '315 km/h',
            acceleration: '2.9s (0-100)',
            drivetrain: 'AWD',
        },
        features: [
            'Premium Leather Interior',
            'Active Noise Cancellation',
            'Heated & Cooled Seats',
            'Wireless Charging',
            '11-Speaker Audio System',
            'Adaptive Cruise Control',
        ],
    },
    {
        id: 4,
        name: 'GT-R Special Edition',
        brand: 'Nissan',
        category: 'Exclusive',
        image: car4,
        gallery: [car4, car5, car1],
        pricePerDay: 899,
        description: 'A rare and exclusive variant featuring unique styling elements and performance enhancements. This limited edition GT-R represents the pinnacle of automotive craftsmanship and exclusivity.',
        specs: {
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol',
            power: '600 HP',
            engine: '3.8L Twin-Turbo V6',
            topSpeed: '325 km/h',
            acceleration: '2.7s (0-100)',
            drivetrain: 'AWD',
        },
        features: [
            'Exclusive Paint Finish',
            'Numbered Plaque',
            'Alcantara Headliner',
            'Forged Carbon Fiber Trim',
            'Special Edition Wheels',
            'Commemorative Key',
        ],
    },
    {
        id: 5,
        name: 'GT-R Track Edition',
        brand: 'Nissan',
        category: 'Performance',
        image: car5,
        gallery: [car5, car2, car3],
        pricePerDay: 749,
        description: 'Born on the track, refined for the road. The Track Edition delivers uncompromising performance with lightweight components and enhanced aerodynamics, making every corner an experience to remember.',
        specs: {
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol',
            power: '600 HP',
            engine: '3.8L Twin-Turbo V6',
            topSpeed: '328 km/h',
            acceleration: '2.6s (0-100)',
            drivetrain: 'AWD',
        },
        features: [
            'Carbon Fiber Roof',
            'Track-Tuned Suspension',
            'Lightweight Forged Wheels',
            'Enhanced Aero Package',
            'Sport Exhaust System',
            'Roll Cage Ready',
        ],
    },
];

export const getVehicleById = (id) => {
    return vehicles.find(v => v.id === parseInt(id));
};

export const getVehiclesByCategory = (category) => {
    if (!category || category === 'All') return vehicles;
    return vehicles.filter(v => v.category === category);
};

export const categories = ['All', 'Sports', 'Performance', 'Luxury', 'Exclusive'];
