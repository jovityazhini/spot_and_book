// Mock Data for SPOT AND BOOK Application

let categories = [
    { id: 1, name: "Gym", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Restaurant", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Spa", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Parlour", image: "https://images.unsplash.com/photo-1560750588-7326176992d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Cloud Kitchen", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Plumbing", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Mechanic", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "Electrical", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 9, name: "Cleaning", image: "https://images.unsplash.com/photo-1585314065975-35b0ada4f4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 10, name: "Tutoring", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 11, name: "Photography", image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 12, name: "Event Planning", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 13, name: "Pet Care", image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 14, name: "Laundry", image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 15, name: "Car Wash", image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
];

let subcategories = [
    { id: 1, name: "Fitness Center", categoryId: 1 },
    { id: 2, name: "Yoga Studio", categoryId: 1 },
    { id: 3, name: "CrossFit", categoryId: 1 },
    { id: 4, name: "Pilates", categoryId: 1 },
    { id: 5, name: "Zumba", categoryId: 1 },
    { id: 6, name: "Italian", categoryId: 2 },
    { id: 7, name: "Chinese", categoryId: 2 },
    { id: 8, name: "South Indian", categoryId: 2 },
    { id: 9, name: "North Indian", categoryId: 2 },
    { id: 10, name: "Continental", categoryId: 2 },
    { id: 11, name: "Fast Food", categoryId: 2 },
    { id: 12, name: "Massage", categoryId: 3 },
    { id: 13, name: "Facial", categoryId: 3 },
    { id: 14, name: "Ayurvedic", categoryId: 3 },
    { id: 15, name: "Body Scrub", categoryId: 3 },
    { id: 16, name: "Aromatherapy", categoryId: 3 },
    { id: 17, name: "Hair Salon", categoryId: 4 },
    { id: 18, name: "Beauty Salon", categoryId: 4 },
    { id: 19, name: "Bridal Makeup", categoryId: 4 },
    { id: 20, name: "Nail Art", categoryId: 4 },
    { id: 21, name: "Hair Coloring", categoryId: 4 },
    { id: 22, name: "Bakery", categoryId: 5 },
    { id: 23, name: "Catering", categoryId: 5 },
    { id: 24, name: "Meal Delivery", categoryId: 5 },
    { id: 25, name: "Tiffin Service", categoryId: 5 },
    { id: 26, name: "Pipe Repair", categoryId: 6 },
    { id: 27, name: "Installation", categoryId: 6 },
    { id: 28, name: "Drain Cleaning", categoryId: 6 },
    { id: 29, name: "Bathroom Fitting", categoryId: 6 },
    { id: 30, name: "Car Service", categoryId: 7 },
    { id: 31, name: "Bike Service", categoryId: 7 },
    { id: 32, name: "AC Repair", categoryId: 7 },
    { id: 33, name: "Engine Repair", categoryId: 7 },
    { id: 34, name: "Tire Change", categoryId: 7 },
    { id: 35, name: "Wiring", categoryId: 8 },
    { id: 36, name: "Appliance Repair", categoryId: 8 },
    { id: 37, name: "Installation", categoryId: 8 },
    { id: 38, name: "Switch & Socket", categoryId: 8 },
    { id: 39, name: "Home Cleaning", categoryId: 9 },
    { id: 40, name: "Office Cleaning", categoryId: 9 },
    { id: 41, name: "Deep Cleaning", categoryId: 9 },
    { id: 42, name: "Carpet Cleaning", categoryId: 9 },
    { id: 43, name: "Math", categoryId: 10 },
    { id: 44, name: "Science", categoryId: 10 },
    { id: 45, name: "Languages", categoryId: 10 },
    { id: 46, name: "Music", categoryId: 10 },
    { id: 47, name: "Dance", categoryId: 10 },
    { id: 48, name: "Wedding Photography", categoryId: 11 },
    { id: 49, name: "Portrait Photography", categoryId: 11 },
    { id: 50, name: "Event Photography", categoryId: 11 },
    { id: 51, name: "Product Photography", categoryId: 11 },
    { id: 52, name: "Wedding Planning", categoryId: 12 },
    { id: 53, name: "Birthday Party", categoryId: 12 },
    { id: 54, name: "Corporate Events", categoryId: 12 },
    { id: 55, name: "Theme Parties", categoryId: 12 },
    { id: 56, name: "Dog Walking", categoryId: 13 },
    { id: 57, name: "Pet Grooming", categoryId: 13 },
    { id: 58, name: "Pet Sitting", categoryId: 13 },
    { id: 59, name: "Veterinary", categoryId: 13 },
    { id: 60, name: "Wash & Fold", categoryId: 14 },
    { id: 61, name: "Dry Cleaning", categoryId: 14 },
    { id: 62, name: "Ironing", categoryId: 14 },
    { id: 63, name: "Shoe Cleaning", categoryId: 14 },
    { id: 64, name: "Exterior Wash", categoryId: 15 },
    { id: 65, name: "Interior Cleaning", categoryId: 15 },
    { id: 66, name: "Full Detailing", categoryId: 15 },
    { id: 67, name: "Waxing & Polishing", categoryId: 15 }
];

let owners = [
    { id: 1, name: "John Smith", email: "john@example.com", phone: "555-1234" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", phone: "555-5678" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", phone: "555-9012" }
];

let locations = [
    { id: 1, name: "FitZone Gym", ownerId: 1, categoryId: 1, subcategoryId: 1, address: "123 Fitness St", city: "Madurai", rating: 4.5, reviews: 12 },
    { id: 2, name: "PowerHouse Gym", ownerId: 1, categoryId: 1, subcategoryId: 3, address: "456 Strength Ave", city: "Madurai", rating: 4.2, reviews: 8 },
    { id: 3, name: "Bella Italia", ownerId: 2, categoryId: 2, subcategoryId: 6, address: "789 Pasta Blvd", city: "Madurai", rating: 4.8, reviews: 25 },
    { id: 4, name: "Dragon Palace", ownerId: 2, categoryId: 2, subcategoryId: 7, address: "101 Noodle Rd", city: "Madurai", rating: 4.3, reviews: 15 },
    { id: 5, name: "Relax Spa", ownerId: 3, categoryId: 3, subcategoryId: 12, address: "202 Calm Ln", city: "Madurai", rating: 4.6, reviews: 20 },
    { id: 6, name: "Beauty Haven", ownerId: 3, categoryId: 4, subcategoryId: 18, address: "303 Glow St", city: "Madurai", rating: 4.4, reviews: 18 },
    { id: 7, name: "Quick Plumbing", ownerId: 1, categoryId: 6, subcategoryId: 26, address: "404 Pipe St", city: "Madurai", rating: 4.1, reviews: 10 },
    { id: 8, name: "Auto Care", ownerId: 2, categoryId: 7, subcategoryId: 30, address: "505 Car Rd", city: "Madurai", rating: 4.3, reviews: 14 },
    { id: 9, name: "Yoga Life", ownerId: 3, categoryId: 1, subcategoryId: 2, address: "606 Peace Ave", city: "Chennai", rating: 4.7, reviews: 22 },
    { id: 10, name: "Saffron", ownerId: 1, categoryId: 2, subcategoryId: 8, address: "707 Spice Blvd", city: "Chennai", rating: 4.5, reviews: 16 },
    { id: 11, name: "Ayur Wellness", ownerId: 2, categoryId: 3, subcategoryId: 14, address: "808 Herbal Ln", city: "Chennai", rating: 4.6, reviews: 19 },
    { id: 12, name: "Style Studio", ownerId: 3, categoryId: 4, subcategoryId: 17, address: "909 Hair St", city: "Chennai", rating: 4.2, reviews: 11 },
    { id: 13, name: "Sparkle Laundry", ownerId: 1, categoryId: 14, subcategoryId: 60, address: "210 Clean St", city: "Madurai", rating: 4.0, reviews: 9 },
    { id: 14, name: "Pet Paradise", ownerId: 2, categoryId: 13, subcategoryId: 56, address: "311 Pet Ave", city: "Chennai", rating: 4.7, reviews: 17 },
    { id: 15, name: "Shine Car Wash", ownerId: 3, categoryId: 15, subcategoryId: 64, address: "412 Auto Rd", city: "Coimbatore", rating: 4.4, reviews: 13 }
];

let bookings = [];
let reviews = [];

let users = [
    { id: 1, name: "Alex Johnson", email: "alex@example.com", password: "password123", role: "user", verified: true },
    { id: 2, name: "Admin User", email: "admin@example.com", password: "admin123", role: "admin", verified: true }
];