
//A list of friends (with name, age, and ticket info).
const friends = [
    {name:"Ana", age: 21, ticketInfo: true},
    {name:"Mari", age: 22, ticketInfo: false},
    {name:"Magda", age: 32, ticketInfo: true},
    {name:"Nino", age: 18, ticketInfo: false},
    {name:"Tika", age: 16, ticketInfo: true},  
    {name:"Nika", age: 40, ticketInfo: false},
    {name:"Lika", age: 20, ticketInfo: true},
    {name:"Luka", age: 27, ticketInfo: true},
    {name:"Nana", age: 12, ticketInfo: true}
    ];
    
//Two separate arrays of snacks.

const snackFirst=["Chips", "Pizza", "Popcorn"];
const snackSecond=["Chocolate", "Yogurt", "Donuts", "Pudding"];

//1. From the list of friends, keep only those who: are 18 or older and have a ticket.

const filteredFriends = friends.filter(friend => friend.age >= 18 && friend.ticketInfo === true);
console.log("They can join the movie: ", filteredFriends);

//2. From the filtered list, create a new array that contains only the names of the friends who are allowed.

const allowedFriends = filteredFriends.map(friend => friend.name);
console.log("Names: ", allowedFriends);

//3. Count how many friends are allowed to come to the movie night.
const counterFriends = allowedFriends.reduce((acc,curr)=>{
    return acc+1;
}, 0);
console.log(counterFriends, "friends are allowed.");

//4. Combine the two snack arrays into one single list of snacks.

// const combined = snackFirst.concat(snackSecond);
// console.log(combined);

const combinedNew = [ ...snackFirst, ...snackSecond];
console.log("Snacks:",combinedNew);

// 5. Final Output (Decision with Boolean logic):

// if (allowedFriends.length === 0){
//     console.log("Movie night is canceled!")
// } else {
//     console.log(`We have ${allowedFriends.length} friends coming: ${allowedFriends.join(", ")}`);
//     console.log (`Snacks: ${combinedNew.join(", ")}`)
// };


let finalDecision = allowedFriends.length === 0 ? "Movie night is canceled!" : ` We have ${allowedFriends.length} friends coming: ${allowedFriends.join(", ")}\n Snacks: ${combinedNew.join(", ")}`;
console.log(finalDecision);
