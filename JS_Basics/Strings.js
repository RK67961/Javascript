const player_name = "John Doe";
console.log(player_name.length); // Output: 8
console.log(player_name.toUpperCase()); // Output: "JOHN DOE"
console.log(player_name.toLowerCase()); // Output: "john doe"
console.log(player_name.includes("Doe")); // Output: true
console.log(player_name.startsWith("John")); // Output: true
console.log(player_name.endsWith("Smith")); // Output: false
console.log(player_name.split(" ")); // Output: ["John", "Doe"]
console.log(player_name.replace("Doe", "Smith")); // Output: "John Smith"
console.log(player_name.includes("Smith")); // Output: true
console.log(player_name.indexOf("Doe")); // Output: 5
console.log(player_name.lastIndexOf("o")); // Output: 7
console.log(player_name.charAt(2)); // Output: "h"
console.log(player_name.charCodeAt(0)); // Output: 74 (ASCII code for 'J')
const player_city="  New York  ";
console.log(player_city.trim());// Output: "New York"
console.log(player_city.trimStart());// Output: "New York  "
console.log(player_city.trimEnd());// Output: "  New York"

const address = "123 Main St, Anytown, USA";
console.log(address.replace("Anytown", "Othertown")); 
console.log(address); // Output: "123 Main St, Anytown, USA"