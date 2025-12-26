// Sample products with ingredients for testing

export const sampleProducts = [
  {
    name: 'Classic Cola',
    brand: 'Generic',
    category: 'Beverages',
    ingredients: 'Carbonated Water, High Fructose Corn Syrup, Caramel Color, Phosphoric Acid, Natural Flavors, Caffeine'
  },
  {
    name: 'Diet Cola',
    brand: 'Generic',
    category: 'Beverages',
    ingredients: 'Carbonated Water, Caramel Color, Phosphoric Acid, Aspartame, Potassium Benzoate, Natural Flavors, Citric Acid, Caffeine'
  },
  {
    name: 'Energy Drink',
    brand: 'Generic',
    category: 'Beverages',
    ingredients: 'Carbonated Water, Sucrose, Glucose, Citric Acid, Taurine, Sodium Bicarbonate, Magnesium Carbonate, Caffeine, Niacinamide, Calcium Pantothenate, Pyridoxine HCl, Vitamin B12, Natural and Artificial Flavors, Colors'
  },
  {
    name: 'BBQ Potato Chips',
    brand: 'Generic',
    category: 'Snacks',
    ingredients: 'Potatoes, Vegetable Oil (Sunflower, Corn, and/or Canola Oil), BBQ Seasoning (Sugar, Salt, Dextrose, Maltodextrin, Torula Yeast, Onion Powder, Spices, Tomato Powder, Paprika, Garlic Powder, Natural Smoke Flavor, Paprika Extract, Natural Flavors)'
  },
  {
    name: 'Chocolate Protein Bar',
    brand: 'Generic',
    category: 'Nutrition',
    ingredients: 'Protein Blend (Whey Protein Isolate, Milk Protein Isolate), Soluble Corn Fiber, Almonds, Water, Erythritol, Natural Flavors, Palm Kernel Oil, Cocoa Butter, Unsweetened Chocolate, Calcium Carbonate, Salt, Sucralose, Soy Lecithin, Steviol Glycosides'
  },
  {
    name: 'Honey Oat Cereal',
    brand: 'Generic',
    category: 'Breakfast',
    ingredients: 'Whole Grain Oats, Sugar, Corn Starch, Honey, Salt, Tripotassium Phosphate, Canola Oil, Natural Flavor, Vitamin E (Mixed Tocopherols) Added to Preserve Freshness. Vitamins and Minerals: Calcium Carbonate, Zinc and Iron (Mineral Nutrients), Vitamin C (Sodium Ascorbate), A B Vitamin (Niacinamide), Vitamin B6 (Pyridoxine Hydrochloride), Vitamin B2 (Riboflavin), Vitamin B1 (Thiamin Mononitrate), Vitamin A (Palmitate), A B Vitamin (Folic Acid), Vitamin B12, Vitamin D3'
  },
  {
    name: 'Instant Ramen Noodles',
    brand: 'Generic',
    category: 'Ready Meals',
    ingredients: 'Enriched Wheat Flour (Wheat Flour, Niacin, Reduced Iron, Thiamine Mononitrate, Riboflavin, Folic Acid), Palm Oil, Salt, Contains Less than 2% of: Autolyzed Yeast Extract, Calcium Silicate, Caramel Color, Citric Acid, Disodium Guanylate, Disodium Inosinate, Dried Leek Flake, Garlic Powder, Hydrolyzed Corn Protein, Hydrolyzed Soy Protein, Hydrolyzed Wheat Protein, Maltodextrin, Monosodium Glutamate, Natural Flavors, Onion Powder, Potassium Carbonate, Powdered Cooked Chicken, Rendered Chicken Fat, Sodium Alginate, Sodium Carbonate, Sodium Tripolyphosphate, Soy Sauce (Water, Wheat, Soybeans, Salt), Spice, TBHQ (Preservative), Wheat Gluten, Yeast Extract'
  },
  {
    name: 'Vanilla Greek Yogurt',
    brand: 'Generic',
    category: 'Dairy',
    ingredients: 'Cultured Grade A Non Fat Milk, Water, Cane Sugar, Contains Less Than 1.5% of: Tapioca Starch, Natural Flavors, Pectin, Fruit and Vegetable Juice (for color), Lemon Juice Concentrate, Vitamin D3'
  },
  {
    name: 'Organic Apple Sauce',
    brand: 'Generic',
    category: 'Snacks',
    ingredients: 'Organic Apples, Water, Organic Cane Sugar, Ascorbic Acid (Vitamin C)'
  },
  {
    name: 'Plant-Based Burger',
    brand: 'Generic',
    category: 'Meat Alternatives',
    ingredients: 'Water, Pea Protein, Expeller-Pressed Canola Oil, Refined Coconut Oil, Rice Protein, Natural Flavors, Cocoa Butter, Mung Bean Protein, Methylcellulose, Potato Starch, Apple Extract, Pomegranate Extract, Salt, Potassium Chloride, Vinegar, Lemon Juice Concentrate, Sunflower Lecithin, Beet Juice Extract (for color)'
  }
];

export const commonIngredients = {
  // Sweeteners
  'high fructose corn syrup': {
    category: 'sweetener',
    description: 'Liquid sweetener made from corn starch',
    concerns: ['High glycemic', 'Excessive consumption linked to obesity'],
    confidence: 'high'
  },
  'aspartame': {
    category: 'sweetener',
    description: 'Artificial low-calorie sweetener',
    concerns: ['Controversial but FDA approved', 'Not suitable for phenylketonurics'],
    confidence: 'medium'
  },
  'erythritol': {
    category: 'sweetener',
    description: 'Sugar alcohol with minimal calories',
    concerns: ['Generally well tolerated', 'Recent studies raise some cardiovascular questions'],
    confidence: 'medium'
  },
  'sucralose': {
    category: 'sweetener',
    description: 'Artificial sweetener 600x sweeter than sugar',
    concerns: ['May affect gut bacteria', 'Minimal caloric impact'],
    confidence: 'medium'
  },

  // Preservatives
  'sodium benzoate': {
    category: 'preservative',
    description: 'Prevents bacterial and fungal growth',
    concerns: ['Can form benzene when combined with vitamin C'],
    confidence: 'high'
  },
  'tbhq': {
    category: 'preservative',
    description: 'Antioxidant preservative for oils',
    concerns: ['Safe at approved levels', 'High doses problematic in animal studies'],
    confidence: 'medium'
  },
  'bht': {
    category: 'preservative',
    description: 'Prevents rancidity in fats',
    concerns: ['Some controversy but generally considered safe'],
    confidence: 'medium'
  },

  // Additives
  'msg': {
    category: 'flavor enhancer',
    description: 'Monosodium glutamate - umami flavor',
    concerns: ['Despite reputation, extensive research shows it is safe', 'Some individuals report sensitivity'],
    confidence: 'high'
  },
  'carrageenan': {
    category: 'thickener',
    description: 'Seaweed-derived thickener',
    concerns: ['Some inflammatory concerns debated', 'FDA approved'],
    confidence: 'medium'
  },
  'soy lecithin': {
    category: 'emulsifier',
    description: 'Keeps ingredients mixed together',
    concerns: ['Generally safe', 'Soy allergen concern'],
    confidence: 'high'
  }
};

export const dietaryFlags = {
  vegan: ['milk', 'whey', 'casein', 'egg', 'gelatin', 'honey', 'chicken', 'beef', 'pork', 'fish'],
  vegetarian: ['gelatin', 'chicken', 'beef', 'pork', 'fish', 'anchovy'],
  glutenFree: ['wheat', 'barley', 'rye', 'malt', 'brewer\'s yeast'],
  dairyFree: ['milk', 'whey', 'casein', 'lactose', 'cream', 'butter', 'cheese'],
  kosher: [], // Would need certification, not just ingredient-based
  halal: ['pork', 'gelatin', 'alcohol'] // Simplified
};
