const STORAGE_KEY = "hay-sushi-order-data";

function product(name, unit, par, onHand) {
  return { id: crypto.randomUUID(), name, unit: unit || "", par: par || "", onHand: onHand || "" };
}

function supplier(name, products) {
  return { id: crypto.randomUUID(), name, greeting: "", counts: {}, products };
}

const seedData = [
  supplier("Wismettac (Wis)", [
    product("Wanei wasabi", "", "min.5ea"),
    product("Kona wasabi", "", "min.5ea"),
    product("Unagi sauce", "", "min.4ea"),
    product("Garlic Flake", "", "min.1pk"),
    product("Onion Flake", "", "min.3pk"),
    product("Edamame Normal", "", "max.2cs"),
    product("Seaweed salad", "", "min.3pk"),
    product("Monarch flour", "", "max.1ea"),
    product("Tempura mix", "", "max.1ea"),
    product("Nori Full", "", "max.20pk"),
    product("Nori Half", "", "max.15pk"),
    product("Ikura", "", "OOS"),
    product("Unagi", "", "max.4cs"),
    product("Albacore Tuna", "", "min.6pk"),
    product("Inari", "", "min.3pk"),
    product("Shitake", "", "min.2pk"),
    product("Mongo Ika", "", "max.2bx"),
    product("Scallop 3s", "", "max.10bx"),
    product("Botan Ebi L", "", "max.3bx"),
    product("Tamago", "", "min.10pk"),
    product("Edamame, peeled", "", "min.10pk"),
  ]),
  supplier("JFC", [
    product("Takowasabi(cooked)", "", "min.2pk"),
    product("Takowasabi(raw)", "", "min.2pk"),
    product("Dried wakame", "", ""),
    product("Koikuchi", "", "max.2ea"),
    product("Usukuchi", "", "min.2ea"),
    product("Nishiki Sushi rice", "", "max.10ea"),
    product("Potato starch", "", "max.1ea"),
    product("Octopus Whole", "", "OOS"),
    product("Pinksoybean", "", "min.5pk"),
    product("Hamachi", "", "max.2bx"),
    product("Scallop 3s", "", "max.10bx"),
    product("Botan Ebi L", "", "max.3bx"),
    product("Tamago", "", "min.10pk"),
    product("Edamame, peeled", "", "min.10pk"),
  ]),
  supplier("Ozawa", [
    product("Shiro miso", "", "max.2cs"),
    product("Sake", "", "max.2cs"),
    product("Dashi kombu", "", "max.1pk"),
    product("Katsuo Bushi", "", "min.2pk"),
    product("Yuzu extract", "", "min.2btl"),
    product("Panko", "", "max.1ea"),
    product("Furikake", "", ""),
    product("Tsuyu", "", "min.4ea"),
    product("Red tobiko", "", "max.5ea"),
    product("Dashi zukuri", "", "min.2ea"),
    product("TOGO soy sauce", "", ""),
    product("Mirin", "", "max.2cs"),
    product("Rice vinegar", "", "max.2cs"),
    product("Udon Noodle", "", "max.4cs"),
    product("Miora", "", "min.1ea"),
  ]),
  supplier("Costco", [
    product("Bellpepper", "", "max.4pk"),
    product("Grapetomato", "", "max.3cs"),
    product("Jalapeno", "", "max.3cs"),
    product("Sausage", "", "max.4pk"),
    product("Pepper, whole", "", ""),
    product("Pepper, ground", "", "max.2ea"),
    product("Wrap, small", "", "max.2ea"),
    product("Wrap, Large", "", "max.1ea"),
    product("Sake", "", ""),
    product("Corn", "", "max.2cs"),
    product("Creamcheese", "", "max.6ea"),
    product("Garlic powder", "", "max.2ea"),
    product("Lemon juice", "", "max.3btl"),
    product("Mayo", "", "max.12cs"),
    product("Pinesol", "", "max.3ea"),
    product("Quinoa", "", "max.2pk"),
    product("Sanitizing spray", "", ""),
    product("Spaghetti", "", "max.12ea"),
    product("UnsaltedButter", "", "max.12ea"),
    product("Bounty", "", "max.5ea"),
    product("Cooking foil", "", ""),
    product("Ketchup", "", ""),
    product("35% cream", "", "max.40ea"),
    product("Tomato can", "", "min.3ea"),
    product("Vinegar, white", "", "max.4ea"),
    product("Toilet paper", "", ""),
    product("Asparagus", "", "max.6bn"),
    product("Cleaningcloth", "", "OOS"),
    product("Laundrydetergent", "", "min.1/3"),
    product("PrepCNT 16/28/38oz", "", ""),
  ]),
  supplier("Dep", [
    product("Parsley", "", "min.3bn"),
    product("Lemon", "", "min.15ea"),
    product("Lime", "", "min.10ea"),
    product("Watermelon radish", "", "min.5ea"),
    product("Kale", "", "min.3bn"),
    product("Avocado", "", "min.4bx", "3.5"),
    product("Cucumber", "", "max.8bx", "6"),
    product("Asparagus", "", "max.6bn"),
  ]),
  supplier("F.up", [
    product("Ginger, white", "", "max.4ea"),
    product("Avocado", "", "min.4bx", "3.5"),
    product("Cucumber", "", "max.8bx", "6"),
    product("Sushiebi 4L", "", "min.15pk"),
    product("GroundTuna", "", "min.7pk"),
  ]),
  supplier("JP seafood", [
    product("Kani", "", "max.4bx", "0"),
  ]),
  supplier("J&F", [
    product("Lobster 2oz", "", "min.30ea"),
  ]),
  supplier("Topstar", [
    product("Bamboo leaf", "", "OOS"),
    product("Amaebi", "", "max.2bx"),
    product("GroundTuna", "", "min.7pk"),
    product("Miora", "", "min.1ea"),
  ]),
];

export function loadSuppliers() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return seedData;
  try {
    return JSON.parse(raw);
  } catch {
    return seedData;
  }
}

export function saveSuppliers(suppliers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers));
}
