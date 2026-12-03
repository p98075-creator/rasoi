// Restaurant settings. Edit this file to change name, tables, UPI ID and menu.
export const firebaseConfig = {
  apiKey: "AIzaSyAMMKNMTte4qBSSWfkmzpnD4gvAxKOK6U0",
  authDomain: "rasoi-demo-1a9b5.firebaseapp.com",
  projectId: "rasoi-demo-1a9b5",
  storageBucket: "rasoi-demo-1a9b5.firebasestorage.app",
  messagingSenderId: "372495766841",
  appId: "1:372495766841:web:e37d3d262039de709e84e8"
};

export const RESTAURANT = {
  id: "rasoi-demo",          // never change this once orders exist
  name: "Rasoi Junction",
  tables: 8,                 // number of tables (QR codes 1 to 8)
  gstPct: 5,                 // set 0 if you do not charge GST
  upiId: "9807584508@naviaxis", // <-- put your real UPI ID here
  upiName: "Prateek Mishra",
  menu: [
    { id: "a1", cat: "Starters", name: "Paneer Tikka", desc: "Charred cottage cheese, mint chutney", price: 240, veg: true },
    { id: "a2", cat: "Starters", name: "Crispy Corn", desc: "Tossed with pepper and spring onion", price: 180, veg: true },
    { id: "a3", cat: "Starters", name: "Chicken 65", desc: "Spicy fried chicken, curry leaf", price: 260, veg: false },
    { id: "a4", cat: "Starters", name: "Hara Bhara Kebab", desc: "Spinach and green pea patties", price: 200, veg: true },
    { id: "m1", cat: "Mains", name: "Butter Chicken", desc: "Creamy tomato gravy, tandoori chicken", price: 320, veg: false },
    { id: "m2", cat: "Mains", name: "Dal Makhani", desc: "Slow-cooked black lentils, butter", price: 240, veg: true },
    { id: "m3", cat: "Mains", name: "Kadhai Paneer", desc: "Capsicum, onion and kadhai masala", price: 280, veg: true },
    { id: "m4", cat: "Mains", name: "Veg Biryani", desc: "Basmati rice, vegetables, raita", price: 220, veg: true },
    { id: "m5", cat: "Mains", name: "Chicken Biryani", desc: "Dum-cooked, with raita", price: 290, veg: false },
    { id: "b1", cat: "Breads", name: "Butter Naan", desc: "Tandoor baked", price: 50, veg: true },
    { id: "b2", cat: "Breads", name: "Garlic Naan", desc: "Garlic and coriander", price: 65, veg: true },
    { id: "b3", cat: "Breads", name: "Tandoori Roti", desc: "Whole wheat", price: 25, veg: true },
    { id: "d1", cat: "Drinks", name: "Masala Chaas", desc: "Spiced buttermilk", price: 60, veg: true },
    { id: "d2", cat: "Drinks", name: "Fresh Lime Soda", desc: "Sweet, salted or mixed", price: 80, veg: true },
    { id: "d3", cat: "Drinks", name: "Mango Lassi", desc: "Thick and chilled", price: 110, veg: true },
    { id: "s1", cat: "Desserts", name: "Gulab Jamun", desc: "Two pieces, warm", price: 90, veg: true },
    { id: "s2", cat: "Desserts", name: "Brownie with Ice Cream", desc: "Walnut brownie, vanilla", price: 160, veg: true }
  ]
};
