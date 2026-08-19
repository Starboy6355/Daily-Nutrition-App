// Bundled offline food database.
// All values are APPROXIMATE, per 100 grams of the food as prepared/cooked
// (unless noted "raw"). Sourced from general nutrition reference ranges —
// treat as estimates for personal tracking, not clinical data.
//
// Fields: cal (kcal), protein (g), carbs (g), fat (g), fiber (g),
//         calcium (mg), iron (mg), vitA (mcg RAE), vitC (mg)

const LOCAL_FOODS = [
  // ---------- Indian breakfast / tiffin ----------
  { name: "Dosa (plain)", category: "Indian · breakfast", per100g: { cal: 168, protein: 3.9, carbs: 28, fat: 4.6, fiber: 1.2, calcium: 10, iron: 0.9, vitA: 0, vitC: 0 }, servings: [{ label: "1 dosa", grams: 80 }] },
  { name: "Masala dosa", category: "Indian · breakfast", per100g: { cal: 186, protein: 4.2, carbs: 27, fat: 6.8, fiber: 1.8, calcium: 14, iron: 1.1, vitA: 25, vitC: 4 }, servings: [{ label: "1 dosa", grams: 120 }] },
  { name: "Idli", category: "Indian · breakfast", per100g: { cal: 132, protein: 4.4, carbs: 26, fat: 0.6, fiber: 1.4, calcium: 11, iron: 1.0, vitA: 0, vitC: 0 }, servings: [{ label: "1 idli", grams: 40 }] },
  { name: "Medu vada", category: "Indian · breakfast", per100g: { cal: 234, protein: 7.8, carbs: 24, fat: 12, fiber: 3.5, calcium: 30, iron: 1.6, vitA: 0, vitC: 0 }, servings: [{ label: "1 vada", grams: 45 }] },
  { name: "Upma", category: "Indian · breakfast", per100g: { cal: 132, protein: 3.2, carbs: 22, fat: 3.8, fiber: 1.6, calcium: 15, iron: 0.7, vitA: 20, vitC: 3 }, servings: [{ label: "1 bowl", grams: 150 }] },
  { name: "Poha", category: "Indian · breakfast", per100g: { cal: 158, protein: 2.8, carbs: 27, fat: 4.5, fiber: 1.1, calcium: 12, iron: 1.3, vitA: 30, vitC: 6 }, servings: [{ label: "1 bowl", grams: 150 }] },
  { name: "Paratha (plain)", category: "Indian · breakfast", per100g: { cal: 260, protein: 5.7, carbs: 34, fat: 11, fiber: 2.2, calcium: 20, iron: 1.5, vitA: 0, vitC: 0 }, servings: [{ label: "1 paratha", grams: 70 }] },
  { name: "Aloo paratha", category: "Indian · breakfast", per100g: { cal: 240, protein: 4.8, carbs: 32, fat: 10, fiber: 2.6, calcium: 22, iron: 1.4, vitA: 10, vitC: 6 }, servings: [{ label: "1 paratha", grams: 90 }] },
  { name: "Uttapam", category: "Indian · breakfast", per100g: { cal: 150, protein: 4.0, carbs: 25, fat: 3.5, fiber: 1.5, calcium: 12, iron: 1.0, vitA: 15, vitC: 4 }, servings: [{ label: "1 uttapam", grams: 100 }] },
  { name: "Puri", category: "Indian · breakfast", per100g: { cal: 330, protein: 6.0, carbs: 35, fat: 18, fiber: 2.0, calcium: 15, iron: 1.6, vitA: 0, vitC: 0 }, servings: [{ label: "1 puri", grams: 25 }] },

  // ---------- Rice / grains / breads ----------
  { name: "Rice (cooked, white)", category: "Grains", per100g: { cal: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, calcium: 10, iron: 0.5, vitA: 0, vitC: 0 }, servings: [{ label: "1 cup", grams: 180 }] },
  { name: "Rice (cooked, brown)", category: "Grains", per100g: { cal: 123, protein: 2.7, carbs: 26, fat: 1.0, fiber: 1.8, calcium: 10, iron: 0.5, vitA: 0, vitC: 0 }, servings: [{ label: "1 cup", grams: 180 }] },
  { name: "Roti / chapati (wheat)", category: "Grains", per100g: { cal: 297, protein: 9.5, carbs: 58, fat: 4.0, fiber: 6.4, calcium: 30, iron: 3.2, vitA: 0, vitC: 0 }, servings: [{ label: "1 roti", grams: 40 }] },
  { name: "Naan", category: "Grains", per100g: { cal: 310, protein: 8.7, carbs: 50, fat: 8.5, fiber: 2.1, calcium: 60, iron: 2.0, vitA: 0, vitC: 0 }, servings: [{ label: "1 naan", grams: 90 }] },
  { name: "Bread (white)", category: "Grains", per100g: { cal: 265, protein: 9.0, carbs: 49, fat: 3.2, fiber: 2.7, calcium: 150, iron: 3.6, vitA: 0, vitC: 0 }, servings: [{ label: "1 slice", grams: 30 }] },
  { name: "Bread (whole wheat)", category: "Grains", per100g: { cal: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 6.8, calcium: 107, iron: 2.5, vitA: 0, vitC: 0 }, servings: [{ label: "1 slice", grams: 30 }] },
  { name: "Oats (cooked)", category: "Grains", per100g: { cal: 71, protein: 2.5, carbs: 12, fat: 1.5, fiber: 1.7, calcium: 9, iron: 0.9, vitA: 0, vitC: 0 } },
  { name: "Wheat flour (atta, raw)", category: "Grains", per100g: { cal: 340, protein: 12, carbs: 69, fat: 2.5, fiber: 11, calcium: 34, iron: 4.6, vitA: 0, vitC: 0 } },
  { name: "Quinoa (cooked)", category: "Grains", per100g: { cal: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8, calcium: 17, iron: 1.5, vitA: 0, vitC: 0 } },
  { name: "Semolina / suji (cooked)", category: "Grains", per100g: { cal: 112, protein: 3.4, carbs: 22, fat: 0.4, fiber: 1.0, calcium: 8, iron: 0.6, vitA: 0, vitC: 0 } },

  // ---------- Dals / legumes ----------
  { name: "Toor dal (cooked)", category: "Legumes", per100g: { cal: 120, protein: 7.3, carbs: 20, fat: 0.7, fiber: 5.0, calcium: 22, iron: 1.9, vitA: 0, vitC: 0 }, servings: [{ label: "1 katori", grams: 150 }] },
  { name: "Moong dal (cooked)", category: "Legumes", per100g: { cal: 105, protein: 7.0, carbs: 19, fat: 0.4, fiber: 4.5, calcium: 20, iron: 1.4, vitA: 0, vitC: 0 }, servings: [{ label: "1 katori", grams: 150 }] },
  { name: "Chana dal (cooked)", category: "Legumes", per100g: { cal: 130, protein: 8.0, carbs: 22, fat: 1.5, fiber: 5.5, calcium: 25, iron: 2.0, vitA: 0, vitC: 0 }, servings: [{ label: "1 katori", grams: 150 }] },
  { name: "Rajma / kidney beans (cooked)", category: "Legumes", per100g: { cal: 127, protein: 8.7, carbs: 22, fat: 0.5, fiber: 6.4, calcium: 28, iron: 2.2, vitA: 0, vitC: 1 }, servings: [{ label: "1 katori", grams: 150 }] },
  { name: "Chole / chickpeas (cooked)", category: "Legumes", per100g: { cal: 164, protein: 8.9, carbs: 27, fat: 2.6, fiber: 7.6, calcium: 49, iron: 2.9, vitA: 0, vitC: 1 }, servings: [{ label: "1 katori", grams: 150 }] },
  { name: "Sambar", category: "Indian · curry", per100g: { cal: 78, protein: 3.4, carbs: 11, fat: 2.2, fiber: 2.5, calcium: 20, iron: 1.0, vitA: 40, vitC: 8 }, servings: [{ label: "1 bowl", grams: 200 }] },
  { name: "Rasam", category: "Indian · curry", per100g: { cal: 40, protein: 1.6, carbs: 6, fat: 1.0, fiber: 1.0, calcium: 10, iron: 0.5, vitA: 10, vitC: 6 }, servings: [{ label: "1 bowl", grams: 200 }] },
  { name: "Curd / plain yogurt", category: "Dairy", per100g: { cal: 60, protein: 3.5, carbs: 4.7, fat: 3.3, fiber: 0, calcium: 121, iron: 0.1, vitA: 27, vitC: 0.5 }, servings: [{ label: "1 katori", grams: 150 }] },

  // ---------- Vegetables ----------
  { name: "Carrot (raw)", category: "Vegetables", per100g: { cal: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8, calcium: 33, iron: 0.3, vitA: 835, vitC: 5.9 } },
  { name: "Potato (boiled)", category: "Vegetables", per100g: { cal: 87, protein: 1.9, carbs: 20, fat: 0.1, fiber: 1.8, calcium: 8, iron: 0.3, vitA: 0, vitC: 13 } },
  { name: "Spinach (cooked)", category: "Vegetables", per100g: { cal: 23, protein: 2.9, carbs: 3.8, fat: 0.4, fiber: 2.2, calcium: 136, iron: 3.6, vitA: 469, vitC: 9.8 } },
  { name: "Cauliflower (cooked)", category: "Vegetables", per100g: { cal: 25, protein: 1.8, carbs: 5.0, fat: 0.3, fiber: 2.3, calcium: 16, iron: 0.4, vitA: 0, vitC: 39 } },
  { name: "Cabbage (cooked)", category: "Vegetables", per100g: { cal: 23, protein: 1.3, carbs: 5.5, fat: 0.1, fiber: 2.2, calcium: 40, iron: 0.4, vitA: 5, vitC: 20 } },
  { name: "Tomato (raw)", category: "Vegetables", per100g: { cal: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, calcium: 10, iron: 0.3, vitA: 42, vitC: 14 } },
  { name: "Onion (raw)", category: "Vegetables", per100g: { cal: 40, protein: 1.1, carbs: 9.3, fat: 0.1, fiber: 1.7, calcium: 23, iron: 0.2, vitA: 0, vitC: 7.4 } },
  { name: "Brinjal / eggplant (cooked)", category: "Vegetables", per100g: { cal: 35, protein: 0.8, carbs: 8.6, fat: 0.2, fiber: 2.5, calcium: 9, iron: 0.2, vitA: 1, vitC: 1.3 } },
  { name: "Bhindi / okra (cooked)", category: "Vegetables", per100g: { cal: 33, protein: 1.9, carbs: 7.5, fat: 0.2, fiber: 3.2, calcium: 82, iron: 0.6, vitA: 36, vitC: 16 } },
  { name: "Bottle gourd / lauki (cooked)", category: "Vegetables", per100g: { cal: 15, protein: 0.6, carbs: 3.4, fat: 0.1, fiber: 1.0, calcium: 26, iron: 0.2, vitA: 1, vitC: 5 } },
  { name: "Peas (cooked)", category: "Vegetables", per100g: { cal: 84, protein: 5.4, carbs: 15, fat: 0.4, fiber: 5.1, calcium: 27, iron: 1.5, vitA: 38, vitC: 14 } },
  { name: "Beetroot (cooked)", category: "Vegetables", per100g: { cal: 44, protein: 1.7, carbs: 10, fat: 0.2, fiber: 2.0, calcium: 16, iron: 0.8, vitA: 2, vitC: 3.6 } },
  { name: "Capsicum / bell pepper (raw)", category: "Vegetables", per100g: { cal: 26, protein: 1.0, carbs: 6.0, fat: 0.3, fiber: 2.1, calcium: 10, iron: 0.4, vitA: 18, vitC: 128 } },
  { name: "Cucumber (raw)", category: "Vegetables", per100g: { cal: 15, protein: 0.7, carbs: 3.6, fat: 0.1, fiber: 0.5, calcium: 16, iron: 0.3, vitA: 5, vitC: 2.8 } },
  { name: "Pumpkin (cooked)", category: "Vegetables", per100g: { cal: 20, protein: 0.7, carbs: 4.9, fat: 0.1, fiber: 0.9, calcium: 15, iron: 0.6, vitA: 170, vitC: 4.7 } },
  { name: "Sweet potato (boiled)", category: "Vegetables", per100g: { cal: 76, protein: 1.4, carbs: 18, fat: 0.1, fiber: 2.5, calcium: 22, iron: 0.6, vitA: 384, vitC: 13 } },
  { name: "Mushroom (cooked)", category: "Vegetables", per100g: { cal: 28, protein: 3.3, carbs: 5.2, fat: 0.4, fiber: 2.0, calcium: 4, iron: 0.9, vitA: 0, vitC: 2 } },
  { name: "Garlic (raw)", category: "Vegetables", per100g: { cal: 149, protein: 6.4, carbs: 33, fat: 0.5, fiber: 2.1, calcium: 181, iron: 1.7, vitA: 0, vitC: 31 } },

  // ---------- Fruits ----------
  { name: "Banana", category: "Fruits", per100g: { cal: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, calcium: 5, iron: 0.3, vitA: 3, vitC: 8.7 }, servings: [{ label: "1 banana", grams: 120 }] },
  { name: "Apple", category: "Fruits", per100g: { cal: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, calcium: 6, iron: 0.1, vitA: 3, vitC: 4.6 }, servings: [{ label: "1 apple", grams: 180 }] },
  { name: "Mango", category: "Fruits", per100g: { cal: 60, protein: 0.8, carbs: 15, fat: 0.4, fiber: 1.6, calcium: 11, iron: 0.2, vitA: 54, vitC: 36 }, servings: [{ label: "1 mango", grams: 200 }] },
  { name: "Papaya", category: "Fruits", per100g: { cal: 43, protein: 0.5, carbs: 11, fat: 0.3, fiber: 1.7, calcium: 20, iron: 0.3, vitA: 47, vitC: 62 }, servings: [{ label: "1 bowl (cubed)", grams: 150 }] },
  { name: "Orange", category: "Fruits", per100g: { cal: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4, calcium: 40, iron: 0.1, vitA: 11, vitC: 53 }, servings: [{ label: "1 orange", grams: 130 }] },
  { name: "Guava", category: "Fruits", per100g: { cal: 68, protein: 2.6, carbs: 14, fat: 1.0, fiber: 5.4, calcium: 18, iron: 0.3, vitA: 31, vitC: 228 }, servings: [{ label: "1 guava", grams: 100 }] },
  { name: "Grapes", category: "Fruits", per100g: { cal: 69, protein: 0.7, carbs: 18, fat: 0.2, fiber: 0.9, calcium: 10, iron: 0.4, vitA: 3, vitC: 3.2 } },
  { name: "Watermelon", category: "Fruits", per100g: { cal: 30, protein: 0.6, carbs: 8, fat: 0.2, fiber: 0.4, calcium: 7, iron: 0.2, vitA: 28, vitC: 8.1 } },
  { name: "Pomegranate", category: "Fruits", per100g: { cal: 83, protein: 1.7, carbs: 19, fat: 1.2, fiber: 4.0, calcium: 10, iron: 0.3, vitA: 0, vitC: 10 } },

  // ---------- Non-veg / eggs ----------
  { name: "Egg (boiled)", category: "Non-veg", per100g: { cal: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, calcium: 50, iron: 1.2, vitA: 160, vitC: 0 }, servings: [{ label: "1 egg", grams: 50 }] },
  { name: "Egg (fried)", category: "Non-veg", per100g: { cal: 196, protein: 13.6, carbs: 0.8, fat: 15, fiber: 0, calcium: 55, iron: 1.5, vitA: 175, vitC: 0 }, servings: [{ label: "1 egg", grams: 55 }] },
  { name: "Chicken breast (cooked, no skin)", category: "Non-veg", per100g: { cal: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, calcium: 15, iron: 1.0, vitA: 6, vitC: 0 }, servings: [{ label: "1 piece", grams: 120 }] },
  { name: "Chicken curry", category: "Non-veg", per100g: { cal: 175, protein: 15, carbs: 5.5, fat: 10, fiber: 1.0, calcium: 20, iron: 1.4, vitA: 30, vitC: 3 }, servings: [{ label: "1 bowl", grams: 200 }] },
  { name: "Mutton curry", category: "Non-veg", per100g: { cal: 210, protein: 17, carbs: 4.5, fat: 14, fiber: 0.8, calcium: 18, iron: 2.2, vitA: 10, vitC: 2 }, servings: [{ label: "1 bowl", grams: 200 }] },
  { name: "Fish curry (rohu/pomfret type)", category: "Non-veg", per100g: { cal: 145, protein: 16, carbs: 3.5, fat: 7, fiber: 0.5, calcium: 30, iron: 1.0, vitA: 15, vitC: 2 }, servings: [{ label: "1 piece + gravy", grams: 150 }] },
  { name: "Fish (grilled/fried, generic)", category: "Non-veg", per100g: { cal: 206, protein: 22, carbs: 0, fat: 12, fiber: 0, calcium: 20, iron: 0.9, vitA: 20, vitC: 0 }, servings: [{ label: "1 piece", grams: 100 }] },
  { name: "Prawns (cooked)", category: "Non-veg", per100g: { cal: 99, protein: 24, carbs: 0.2, fat: 0.3, fiber: 0, calcium: 70, iron: 0.5, vitA: 0, vitC: 0 } },
  { name: "Mutton biryani", category: "Non-veg", per100g: { cal: 200, protein: 8.5, carbs: 22, fat: 8.8, fiber: 1.0, calcium: 20, iron: 1.4, vitA: 15, vitC: 2 }, servings: [{ label: "1 plate", grams: 300 }] },
  { name: "Chicken biryani", category: "Non-veg", per100g: { cal: 190, protein: 9.0, carbs: 23, fat: 7.5, fiber: 1.0, calcium: 18, iron: 1.2, vitA: 15, vitC: 2 }, servings: [{ label: "1 plate", grams: 300 }] },

  // ---------- Dairy / protein ----------
  { name: "Milk (whole)", category: "Dairy", per100g: { cal: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0, calcium: 113, iron: 0, vitA: 46, vitC: 0.9 } },
  { name: "Milk (toned/low fat)", category: "Dairy", per100g: { cal: 44, protein: 3.4, carbs: 4.9, fat: 1.5, fiber: 0, calcium: 120, iron: 0, vitA: 30, vitC: 0.9 } },
  { name: "Paneer", category: "Dairy", per100g: { cal: 265, protein: 18, carbs: 1.2, fat: 20, fiber: 0, calcium: 208, iron: 0.5, vitA: 90, vitC: 0 } },
  { name: "Cheese (cheddar)", category: "Dairy", per100g: { cal: 402, protein: 25, carbs: 1.3, fat: 33, fiber: 0, calcium: 721, iron: 0.7, vitA: 265, vitC: 0 } },
  { name: "Ghee", category: "Dairy", per100g: { cal: 900, protein: 0, carbs: 0, fat: 100, fiber: 0, calcium: 0, iron: 0, vitA: 840, vitC: 0 } },
  { name: "Butter", category: "Dairy", per100g: { cal: 717, protein: 0.9, carbs: 0.1, fat: 81, fiber: 0, calcium: 24, iron: 0, vitA: 684, vitC: 0 } },
  { name: "Tofu", category: "Protein", per100g: { cal: 76, protein: 8.0, carbs: 1.9, fat: 4.8, fiber: 0.3, calcium: 350, iron: 5.4, vitA: 0, vitC: 0 } },
  { name: "Peanuts (roasted)", category: "Nuts & seeds", per100g: { cal: 567, protein: 26, carbs: 16, fat: 49, fiber: 8.5, calcium: 92, iron: 4.6, vitA: 0, vitC: 0 } },
  { name: "Almonds", category: "Nuts & seeds", per100g: { cal: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5, calcium: 269, iron: 3.7, vitA: 0, vitC: 0 } },
  { name: "Cashews", category: "Nuts & seeds", per100g: { cal: 553, protein: 18, carbs: 30, fat: 44, fiber: 3.3, calcium: 37, iron: 6.7, vitA: 0, vitC: 0.5 } },
  { name: "Walnuts", category: "Nuts & seeds", per100g: { cal: 654, protein: 15, carbs: 14, fat: 65, fiber: 6.7, calcium: 98, iron: 2.9, vitA: 0, vitC: 1.3 } },

  // ---------- Snacks / miscellaneous ----------
  { name: "Samosa", category: "Snacks", per100g: { cal: 262, protein: 4.0, carbs: 26, fat: 16, fiber: 2.0, calcium: 20, iron: 1.2, vitA: 10, vitC: 3 }, servings: [{ label: "1 samosa", grams: 60 }] },
  { name: "Pakora / bhaji", category: "Snacks", per100g: { cal: 315, protein: 6.5, carbs: 28, fat: 20, fiber: 3.0, calcium: 25, iron: 1.4, vitA: 15, vitC: 4 }, servings: [{ label: "1 piece", grams: 25 }] },
  { name: "Poha chivda", category: "Snacks", per100g: { cal: 480, protein: 8.0, carbs: 55, fat: 25, fiber: 3.5, calcium: 20, iron: 2.0, vitA: 5, vitC: 1 } },
  { name: "Biscuit (glucose/plain)", category: "Snacks", per100g: { cal: 440, protein: 6.5, carbs: 75, fat: 14, fiber: 1.5, calcium: 30, iron: 1.8, vitA: 0, vitC: 0 }, servings: [{ label: "1 biscuit", grams: 10 }] },
  { name: "Namkeen mixture", category: "Snacks", per100g: { cal: 500, protein: 12, carbs: 45, fat: 30, fiber: 5.0, calcium: 40, iron: 2.5, vitA: 5, vitC: 1 } },
  { name: "Popcorn (plain)", category: "Snacks", per100g: { cal: 387, protein: 12, carbs: 78, fat: 4.5, fiber: 15, calcium: 7, iron: 3.2, vitA: 0, vitC: 0 } },
  { name: "Potato chips", category: "Snacks", per100g: { cal: 536, protein: 6.6, carbs: 53, fat: 35, fiber: 4.4, calcium: 24, iron: 1.2, vitA: 0, vitC: 15 } },
  { name: "Dark chocolate", category: "Snacks", per100g: { cal: 546, protein: 4.9, carbs: 61, fat: 31, fiber: 7, calcium: 73, iron: 11.9, vitA: 3, vitC: 0 } },
  { name: "Jalebi", category: "Sweets", per100g: { cal: 370, protein: 3.0, carbs: 58, fat: 15, fiber: 0.5, calcium: 10, iron: 0.8, vitA: 0, vitC: 0 }, servings: [{ label: "1 piece", grams: 25 }] },
  { name: "Gulab jamun", category: "Sweets", per100g: { cal: 330, protein: 4.2, carbs: 46, fat: 15, fiber: 0.3, calcium: 60, iron: 0.5, vitA: 20, vitC: 0 }, servings: [{ label: "1 piece", grams: 40 }] },
  { name: "Ladoo (besan)", category: "Sweets", per100g: { cal: 480, protein: 8.0, carbs: 55, fat: 25, fiber: 2.0, calcium: 30, iron: 1.8, vitA: 10, vitC: 0 }, servings: [{ label: "1 ladoo", grams: 30 }] },
  { name: "Rasgulla", category: "Sweets", per100g: { cal: 186, protein: 4.0, carbs: 35, fat: 3.5, fiber: 0, calcium: 60, iron: 0.3, vitA: 5, vitC: 0 }, servings: [{ label: "1 piece", grams: 40 }] },
  { name: "Halwa (carrot)", category: "Sweets", per100g: { cal: 300, protein: 4.0, carbs: 38, fat: 15, fiber: 2.0, calcium: 80, iron: 0.6, vitA: 400, vitC: 3 } },

  // ---------- Beverages ----------
  { name: "Tea (with milk & sugar)", category: "Beverages", per100g: { cal: 40, protein: 0.8, carbs: 6.5, fat: 1.2, fiber: 0, calcium: 25, iron: 0, vitA: 5, vitC: 0 }, servings: [{ label: "1 cup", grams: 150 }] },
  { name: "Coffee (with milk & sugar)", category: "Beverages", per100g: { cal: 45, protein: 0.9, carbs: 7, fat: 1.3, fiber: 0, calcium: 28, iron: 0, vitA: 5, vitC: 0 }, servings: [{ label: "1 cup", grams: 150 }] },
  { name: "Buttermilk / chaas", category: "Beverages", per100g: { cal: 32, protein: 2.0, carbs: 3.5, fat: 1.0, fiber: 0, calcium: 80, iron: 0, vitA: 10, vitC: 0 }, servings: [{ label: "1 glass", grams: 250 }] },
  { name: "Lassi (sweet)", category: "Beverages", per100g: { cal: 90, protein: 2.5, carbs: 14, fat: 2.5, fiber: 0, calcium: 90, iron: 0, vitA: 15, vitC: 0 }, servings: [{ label: "1 glass", grams: 250 }] },
  { name: "Coconut water", category: "Beverages", per100g: { cal: 19, protein: 0.7, carbs: 3.7, fat: 0.2, fiber: 1.1, calcium: 24, iron: 0.3, vitA: 0, vitC: 2.4 }, servings: [{ label: "1 glass", grams: 240 }] },
  { name: "Fruit juice (mixed, sweetened)", category: "Beverages", per100g: { cal: 54, protein: 0.3, carbs: 13, fat: 0.1, fiber: 0.2, calcium: 8, iron: 0.2, vitA: 10, vitC: 15 }, servings: [{ label: "1 glass", grams: 250 }] },
];

// Generic fallback units offered for any food that doesn't define its own `servings`.
const GENERIC_UNITS = [
  { label: "Piece (~50g)", grams: 50 },
  { label: "Bowl (~150g)", grams: 150 },
  { label: "Katori (~150g)", grams: 150 },
  { label: "Cup (~200g)", grams: 200 },
  { label: "Glass (~250g)", grams: 250 },
  { label: "Slice (~30g)", grams: 30 },
];
