
import foodStarters from '../assets/food_starters.png';
import foodBreads from '../assets/food_breads.png';
import foodDrinks from '../assets/food_drinks.png';
import foodTiffin from '../assets/food_tiffin.png';
import foodBiryani from '../assets/food_biryani.png';
import foodMeals from '../assets/food_meals.png';
import foodCurry from '../assets/food_curry.png';
import foodDessert from '../assets/food_dessert.png';

export const menuItems = [
    {
        category: "STARTERS",
        image: foodStarters,
        columns: ["Item", "Qty / Piece", "Price (€)", "Min Order", "Min Price (€)"],
        items: [
            { name: "Chicken 65", qty: "100g", price: "4.5", minOrder: "1 kg", minPrice: "45" },
            { name: "Egg Puffs", qty: "1 pc", price: "2", minOrder: "20 pcs", minPrice: "—" },
            { name: "Fish (Doraden) Fry", qty: "1 pc", price: "5", minOrder: "12 pcs", minPrice: "—" },
            { name: "Gobi 65", qty: "100g", price: "3.5", minOrder: "1 kg", minPrice: "35" },
            { name: "Lamb Chukka", qty: "120g", price: "5", minOrder: "1 kg", minPrice: "50" },
            { name: "Masala Vadai", qty: "1 pc", price: "0.75", minOrder: "20 pcs", minPrice: "—" },
            { name: "Medhu Vadai", qty: "1 pc", price: "1", minOrder: "20 pcs", minPrice: "—" },
            { name: "Mushroom 65", qty: "100g", price: "3.5", minOrder: "1 kg", minPrice: "35" },
            { name: "Onion Pakoda", qty: "1 pc", price: "1", minOrder: "20 pcs", minPrice: "—" },
            { name: "Pepper Chicken", qty: "120g", price: "4.5", minOrder: "1 kg", minPrice: "45" },
            { name: "Samosa", qty: "1 pc", price: "2", minOrder: "25 pcs", minPrice: "—" },
            { name: "Vegetable Puffs", qty: "1 pc", price: "2", minOrder: "20 pcs", minPrice: "—" },
        ]
    },
    {
        category: "VARIETY RICE",
        image: foodMeals,
        columns: ["Item", "Qty", "Price (€)"],
        items: [
            { name: "Bisibelabath", qty: "650g", price: "8" },
            { name: "Coconut Rice", qty: "650g", price: "7" },
            { name: "Curd Rice", qty: "650g", price: "6" },
            { name: "Jeera Rice", qty: "650g", price: "7" },
            { name: "Lemon Rice", qty: "650g", price: "7" },
            { name: "Mango Rice", qty: "650g", price: "7" },
            { name: "Tamarind Rice", qty: "650g", price: "7" },
            { name: "Tomato Rice", qty: "650g", price: "7" },
        ]
    },
    {
        category: "CURRY / GRAVY",
        image: foodCurry,
        columns: ["Item", "Qty", "Price (€)", "Min Order", "Min Price (€)"],
        items: [
            { name: "Aloo Mutter Curry", qty: "200g", price: "5", minOrder: "1.5 lt", minPrice: "37.5" },
            { name: "Brinjal Curry", qty: "200g", price: "5", minOrder: "1.5 lt", minPrice: "37.5" },
            { name: "Butter Chicken", qty: "200g", price: "7", minOrder: "1.5 lt", minPrice: "52.5" },
            { name: "Chenna Masala", qty: "200g", price: "4", minOrder: "1.5 lt", minPrice: "30" },
            { name: "Chicken Gravy", qty: "200g", price: "7", minOrder: "1.5 lt", minPrice: "52.5" },
            { name: "Fish (Doraden) Gravy", qty: "200g", price: "10", minOrder: "1.5 lt", minPrice: "75" },
            { name: "Lamb Gravy", qty: "200g", price: "9", minOrder: "1.5 lt", minPrice: "67.5" },
            { name: "Paneer Butter Masala", qty: "200g", price: "7", minOrder: "1.5 lt", minPrice: "52.5" },
            { name: "Paneer Peas Masala", qty: "200g", price: "6", minOrder: "1.5 lt", minPrice: "45" },
            { name: "Potato Masala", qty: "200g", price: "3", minOrder: "1.5 lt", minPrice: "22.5" },
            { name: "Prawns Masala", qty: "200g", price: "10", minOrder: "1.5 lt", minPrice: "75" },
            { name: "Rajma", qty: "200g", price: "4", minOrder: "1.5 lt", minPrice: "30" },
            { name: "Veg Gravy", qty: "200g", price: "4", minOrder: "1.5 lt", minPrice: "30" },
        ]
    },
    {
        category: "TIFFIN",
        image: foodTiffin,
        columns: ["Item", "Qty", "Price (€)"],
        items: [
            { name: "Chappati (Wheat)", qty: "1", price: "1.25" },
            { name: "Dosa with Chutney & Sambar", qty: "1", price: "4" },
            { name: "Egg Dosa", qty: "1", price: "5" },
            { name: "Idly", qty: "1", price: "2" },
            { name: "Masala Dosa", qty: "1", price: "5" },
            { name: "Parota", qty: "1", price: "1.5" },
            { name: "Podi Dosa", qty: "1", price: "4" },
            { name: "Pongal (Ven)", qty: "650g", price: "8" },
            { name: "Poori", qty: "1", price: "1.5" },
        ]
    },
    {
        category: "BIRYANI",
        image: foodBiryani,
        columns: ["Item", "Qty", "Price (€)"],
        items: [
            { name: "Chicken / Egg / Onion Biryani", qty: "650g", price: "9" },
            { name: "Lamb Biryani with Raita", qty: "650g", price: "12" },
            { name: "Veg Biryani with Raita", qty: "650g", price: "8" },
        ]
    },
    {
        category: "MEALS",
        image: foodMeals,
        columns: ["Item", "Price (€)"],
        items: [
            { name: "Veg Meals (Full South Indian Thali)", price: "15" },
        ]
    },
    {
        category: "SOFT DRINKS",
        image: foodDrinks,
        columns: ["Item", "Qty", "Price (€)", "Min Order", "Min Price (€)"],
        items: [
            { name: "Mango Lassi", qty: "120ml", price: "2", minOrder: "2 lt", minPrice: "30" },
            { name: "Rose Milk", qty: "120ml", price: "1.5", minOrder: "2 lt", minPrice: "25" },
            { name: "Tea", qty: "120ml", price: "1.5", minOrder: "—", minPrice: "—" },
        ]
    },
    {
        category: "COMBOS",
        image: foodTiffin, // Using tiffin image as fallback for combos
        columns: ["Combo", "Price (€)"],
        items: [
            { name: "Chappathi (3 pcs) + Paneer Peas Masala", price: "9" },
            { name: "Chicken Biryani Combo", price: "17" },
            { name: "Jeera Rice + Dal Fry + Appalam", price: "8" },
            { name: "Poori (3 pcs) + Chenna Masala", price: "9" },
            { name: "Veg Biryani Combo", price: "12" },
            { name: "White Rice + Rajma Masala", price: "8" },
        ]
    },
];

export const packages = [
    {
        id: 1,
        name: "Basic Package",
        price: "15 € / person",
        features: ["Welcome Drink", "1 Starter", "Main Course (2 items)", "Dessert", "Service Staff included"]
    },
    {
        id: 2,
        name: "Premium Package",
        price: "25 € / person",
        features: ["Welcome Drink", "3 Starters", "Main Course (4 items)", "Assorted Breads", "2 Desserts", "Live Station", "Service Staff included"]
    },
    {
        id: 3,
        name: "Royal Wedding Package",
        price: "40 € / person",
        features: ["Premium Welcome Drinks", "5 Starters", "Unlimited Main Course Buffet", "Assorted Breads & Rice", "3 Desserts", "Multiple Live Stations", "Full Service & Decoration"]
    }
];

export const testimonials = [
    {
        id: 1,
        name: "KUMARESAN Germany",
        text: "Authentic south Indian tasty food, home preparation and less price for weekly, party orders.",
        image: "https://ui-avatars.com/api/?name=K&background=random"
    },
    {
        id: 2,
        name: "Ramasamy Palanivel",
        text: "Very good taste, delivered on time for our function. Enjoyed the real south Indian taste.",
        image: "https://ui-avatars.com/api/?name=R&background=random"
    },
    {
        id: 3,
        name: "Suresh R",
        text: "We loved the food, the biriyani, varieties of dosai, Veg/Egg Puff and great hospitality.",
        image: "https://ui-avatars.com/api/?name=S&background=random"
    }
];
