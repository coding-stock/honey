/* Each item: "Name|price|description". Edit here; the site rebuilds the menu. */
const RS = "With rice, chips, peas or salads", CH = "With chips", BR = "Served with bread", WR = "Chicken, beef or fish, served with chips";
const mk = (a, d) => a.map(s => { const [n, p, x] = s.split("|"); return { n, p, d: x || d || "" }; });
const MENU = {
  food: {
    "Special Breakfast": mk(["Plain Omelette|12000|With sausage, potato wedges, sliced bread, sliced avocado, baked beans and a choice of coffee", "Spanish Omelette|12000|With sausage, potato wedges, sliced bread, sliced avocado, baked beans and a choice of coffee", "Special Omelette|12000|With fruits, salads and a choice of coffee"]),
    "Breakfast": mk(["Plain Omelette|4000|3 plain eggs served with toasted bread", "Chapati Omelette|4000|Chapati rolled with 2 eggs", "Spanish Omelette|5000|3 plain eggs with diced onions, tomatoes and green pepper, served with toasted bread", "Special Omelette|6000|4 plain eggs, meat, onions, green pepper, tomatoes, cheese and chips", "Hot Pot (Agatogo)|11500|Green bananas, potatoes and veggies, with meat of your choice: beef, chicken strips or fish flakes", "Macedoine|6000|Fresh fruits cut into small bite-sized pieces", "Plate of Fruits|7000|A plate of well sliced fruits"]),
    "Soups": mk(["Mushroom Soup|5500", "Fish Soup|6500", "Pumpkin Soup|5500", "Mixed Soup|6000", "Vegetable Soup|5500"], BR),
    "Salads": mk(["Lemon Chicken Salad|13000|Lettuce, chicken, cheese, tomatoes, nuts and sweet corn", "Mixed Salad|9000|Cucumber, onions, carrots, tomatoes, lettuce, eggs and avocado", "Tuna Salad|13000|Tuna fish, cucumber, onions, tomatoes, eggs, black olives, mayonnaise and lettuce", "Salad du Chef|13000|Cucumber, cheese, eggs, ham, onions, carrots, tomatoes, avocado, black olives and lettuce", "Chicken Caesar Salad|13000|Lettuce, avocado, chicken, cheese, tomatoes, eggs and croutons"]),
    "Chicken": mk(["Chicken Stew|10000", "Chicken Wings|11000|With chips and salads", "Chicken Curry|12000", "Chicken Leg|12500", "Chicken Breast|13000", "Stir-Fried Chicken|12000", "Crispy Chicken|13500", "Chicken Cordon Bleu|14000", "Chicken Peanut Butter Sauce|13500"], RS),
    "Fish": mk(["Fish Stew|12000", "Fried Fish|14000", "Fish Finger|14500|With chips and salads", "Poisson de Bonne Femme|15000", "Fish Peanut Butter Sauce|15000", "Pan-Fried Fish Mushroom Sauce|15000"], RS),
    "Beef": mk(["Beef Liver|9000", "Beef Stew|9500", "Fried Beef|10500", "Beef Stroganoff|12000", "Beef Steak|13000", "Stir-Fried Beef|13000", "Beef Steak Pepper Sauce|14500", "Beef Cordon Bleu|15000"], RS),
    "Wraps": mk(["Wraps|10000", "Quesadilla|11500", "Shawarma|13000"], WR),
    "Burgers": mk(["Beef Burger|7500", "Cheese Burger|9000", "Chicken Burger|9000"], CH),
    "BBQ": mk(["Fish Brochette|13500", "Chicken Brochette|11000", "Beef Brochette|11000", "Goat Brochette|10000", "Zingaro Brochette|10000", "Goat Leg Nyamacoma|25000", "Goat Arm Nyamacoma|15000", "Goat Ribs Nyamacoma|25000", "Beef Ribs Nyamacoma|10000", "Beef Nyamacoma (1kg)|20000", "Rabbit|20000", "Chicken Mayonnaise|25000|With fried potatoes", "Whole Chicken|23000|With chips and salads", "Half Chicken|17000|With chips and salads", "Whole Tilapia Fish|25000|With chips and salads"], CH),
    "Pizza": mk(["Tuna Pizza|15000|Tuna, tomatoes, green pepper, mozzarella and onions", "BBQ Chicken|15000|Chicken, onions, sweet corn, mozzarella and tomatoes", "Vegetarian Pizza|15000|Tomatoes, onions, mushroom, green pepper and mozzarella", "Hawaiian Pizza|15000|Pineapple, pepperoni and mozzarella", "Plain Cheese Pizza|12000|Red sauce and mozzarella", "Four Season|15000|Chicken, beef, ham, black olives, tomatoes, green pepper and mozzarella"]),
    "Pasta": mk(["Spaghetti Bolognese|9000|Spaghetti with minced meat sauce", "Penne Alfredo|9000|Penne, cream fresh, ham and veggies", "Spaghetti Chicken Alfredo|9000|Spaghetti, chicken, veggies and white sauce"])
  },
  drinks: {
    "Hot Coffee": mk(["Espresso|1500 / 2500|Single / double", "Americano|2500", "Cappuccino|3000", "Cafe Latte|3000", "African Coffee|3000", "Black Coffee|3000", "Cafe Mocha|4000", "Spiced Coffee|5500"]),
    "Tea": mk(["Black Tea|2000", "Green Tea|2000", "Hot Milk|2500", "Hot Chocolate|3000", "African Tea|3000", "Ginger Tea|3000", "Lemon Tea|3500", "Ginger Lemon Tea|4000", "Spiced Tea|4000"]),
    "Iced Coffee": mk(["Iced Americano|3000", "Iced Latte|4000", "Iced Mocha|4500", "Iced Lemon Tea|4500"]),
    "Fresh Juices": mk(["Tree Tomato|4000", "Pineapple|4000", "Passion|4000", "Avocado|4500", "Mocktail|5000", "Green Detox|5000", "Lemonade|5000", "Mango|5500"]),
    "Smoothies": mk(["Tropical|6000|Papaya, mango, banana, coconut and pineapple", "Peanut Butter & Banana|6000|Banana, peanut butter and yoghurt", "Mango Smoothie|6000|Mango, milk and ice cubes", "Sweet Africana|6000|Pineapple, banana, yoghurt and tree tomato", "Tropicalada|6000|Pineapple, banana, yoghurt and coconut", "Mango Berry|6000|Mango, strawberry, banana and ice cubes", "Honey Smoothie|6000|Honey, mango and strawberry", "Caribbean|6000|Mango, passion, orange, ice cubes and strawberry", "Lemon Breeze|6000|Lemon, orange, banana, pineapple and yoghurt", "Coffee Smoothie|7500|Espresso, banana, milk and yoghurt"]),
    "Milkshakes": mk(["Vanilla|6000", "Strawberry|6000", "Chocolate|6000", "Mixed|7000", "Oreo|7000", "Lotus|8000", "Mocha|8000"]),
    "Mojitos": mk(["Virgin Mojito|6000|Sprite, lemon, white sugar and mint", "Passion Mojito|6000|Sprite, lemon, passion, white sugar and mint", "Sunshine Mojito|7000|Sprite, lemon, orange, grenadine, white sugar and mint"]),
    "Ice Cream": mk(["Vanilla|2000", "Strawberry|2000", "Chocolate|2000"])
  }
};
