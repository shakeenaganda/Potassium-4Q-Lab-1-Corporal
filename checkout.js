const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
   let buyer = PARAMS.get("buyer");
   document.getElementById("greetings").innerText = `Hello, ${buyer}!`;

   let money = PARAMS.get("money");
   document.getElementById("money").innerText = `You have ${money} pesos.`;

   let doubleCheeseburger = PARAMS.get("doubleCheeseburger");
   let strawberryFrappucino = PARAMS.get("strawberryFrappucino");

   let total = (doubleCheeseburger*1)+(strawberryFrappucino*1);

   let change = money-total;

   document.getElementById("result").innerText = `Your total is ${result}`;
   document.getElementById("change").innerText = `Your change is ${change}`;



}
