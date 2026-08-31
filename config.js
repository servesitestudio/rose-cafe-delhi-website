/**
 * Rose Cafe Delhi - Ultra-Minimalist Content Configuration
 */

window.BRAND_CONFIG = {
  name: "Rose Cafe",
  tagline: "Victorian Elegance • Saket, New Delhi",
  shortDesc: "Delhi's serene Victorian sanctuary serving specialty coffee, Italian mains & artisanal pastries.",
  address: "2, Westend Marg, Saidulajab, Saket, New Delhi, 110030",
  phone: "+91 98101 01132",
  email: "rosecafedelhi@gmail.com",
  metro: "Saket Metro Station (Yellow Line) - 5 Min Walk",

  menuCategories: [
    { id: 'all', label: 'All' },
    { id: 'coffee', label: 'Coffee' },
    { id: 'mains', label: 'Mains' },
    { id: 'waffles', label: 'Waffles' },
    { id: 'desserts', label: 'Desserts' }
  ],

  menuItems: [
    {
      id: 1,
      name: "Spaghetti Aglio Olio",
      category: "mains",
      price: "₹525",
      desc: "Tossed in extra virgin olive oil, golden garlic, and chili flakes.",
      tags: ["House Special"],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
      popular: true,
      science: {
        compound: "Garlic Allicin & Olive Oil",
        benefits: ["Antimicrobial & arterial support", "Polyphenols lower cholesterol", "Capsaicin boosts metabolism"]
      }
    },
    {
      id: 2,
      name: "Espresso Caramel Cake",
      category: "desserts",
      price: "₹345",
      desc: "Double-shot espresso sponge layered with rich caramel sauce.",
      tags: ["Bestseller"],
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
      popular: true,
      science: {
        compound: "Espresso Chlorogenic Acid",
        benefits: ["Caffeine enhances alertness", "Polyphenols protect neurons", "Sustained glucose balance"]
      }
    },
    {
      id: 3,
      name: "Belgian Dark Chocolate Waffle",
      category: "waffles",
      price: "₹420",
      desc: "Crisp waffle with dark chocolate ganache and vanilla ice cream.",
      tags: ["Favorite"],
      image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80",
      popular: true,
      science: {
        compound: "70% Cocoa Flavanols",
        benefits: ["Enhances vascular blood flow", "Elevates serotonin & mood", "Almonds supply Vitamin E"]
      }
    },
    {
      id: 4,
      name: "Margherita & Pesto Pizza",
      category: "mains",
      price: "₹575",
      desc: "Thin crispy base with tomato sauce, mozzarella, and fresh pesto.",
      tags: ["Thin Crust"],
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80",
      popular: false,
      science: {
        compound: "Tomato Lycopene & Basil",
        benefits: ["Cardiovascular antioxidants", "Anti-inflammatory eugenol", "Calcium & protein"]
      }
    },
    {
      id: 5,
      name: "Rose & Lavender Cold Brew",
      category: "coffee",
      price: "₹295",
      desc: "Cold brewed espresso infused with rose syrup and lavender.",
      tags: ["Signature"],
      image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
      popular: true,
      science: {
        compound: "Rose & Lavender Essence",
        benefits: ["Promotes skin hydration", "Reduces stress & cortisol", "67% lower acidity"]
      }
    },
    {
      id: 6,
      name: "Slow Roasted Chicken Tart",
      category: "mains",
      price: "₹495",
      desc: "Flaky puff pastry with rosemary chicken and garden salad.",
      tags: ["Non-Veg"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      popular: false,
      science: {
        compound: "Rosemary & Lean Protein",
        benefits: ["Protects neural cells", "Leucine supports muscle repair", "Quercetin immunity boost"]
      }
    }
  ],

  gallery: [
    { title: "Garden Patio", category: "Outdoor", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" },
    { title: "Pastel Dining", category: "Interiors", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" },
    { title: "Pet Lawn", category: "Pets 🐾", image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80" }
  ],

  reviews: [
    {
      name: "Aanya Sharma",
      role: "Food Critic",
      comment: "Minimalist perfection. The food quality and quiet garden vibe in Saket are unmatched.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Rohan & Milo 🐾",
      role: "Pet Parent",
      comment: "A peaceful garden sanctuary for pets and coffee lovers alike.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    }
  ]
};
