let currentState = welcoming;
let order = {
  item: "",
  size: "",
  attribute: "",
  drink: ""
};

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput() {
  currentState = welcoming;
  order = { item: "", size: "", attribute: "", drink: "" };
}

function welcoming(sInput) {
  let aReturn = [];
  currentState = itemSelection;
  aReturn.push("Welcome to Idilor Takeout in Mississauga!");
  aReturn.push("What are you craving today? We have Pizza and Poutine.");
  return aReturn;
}

function itemSelection(sInput) {
  let aReturn = [];
  let input = sInput.toLowerCase();
  
  if (input.includes("pizza")) {
    order.item = "Pizza";
    aReturn.push("Great choice! What size pizza? (Small, Medium, Large)");
    currentState = sizeSelection;
  } else if (input.includes("poutine")) {
    order.item = "Poutine";
    aReturn.push("Awesome! What size poutine? (Regular, Large)");
    currentState = sizeSelection;
  } else {
    aReturn.push("Sorry, we only have Pizza and Poutine. Which would you like?");
  }
  return aReturn;
}

function sizeSelection(sInput) {
  let aReturn = [];
  order.size = sInput;
  
  if (order.item === "Pizza") {
    aReturn.push("What topping would you like? (Pepperoni, Veggie, Cheese)");
  } else {
    aReturn.push("What style of poutine? (Classic, Pulled Pork)");
  }
  
  currentState = attributeSelection;
  return aReturn;
}

function attributeSelection(sInput) {
  let aReturn = [];
  order.attribute = sInput;
  aReturn.push("Would you like to add a refreshing drink for just $2? (Yes/No)");
  currentState = upsellSelection;
  return aReturn;
}

function upsellSelection(sInput) {
  let aReturn = [];
  let input = sInput.toLowerCase();
  
  if (input.startsWith('y')) {
    aReturn.push("What drink would you like? (Coke, Sprite, Water)");
    currentState = drinkSelection;
  } else {
    aReturn.push(`Perfect. You ordered a ${order.size} ${order.item} with ${order.attribute}.`);
    aReturn.push("Your order will be ready for pickup in 20 minutes!");
    currentState = welcoming; // Reset the bot for a new order
  }
  return aReturn;
}

function drinkSelection(sInput) {
  let aReturn = [];
  order.drink = sInput;
  aReturn.push(`Perfect. You ordered a ${order.size} ${order.item} with ${order.attribute}, and a ${order.drink}.`);
  aReturn.push("Your order will be ready for pickup in 20 minutes!");
  currentState = welcoming; // Reset the bot for a new order
  return aReturn;
}