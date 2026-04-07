/**
 * Hello World in JavaScript
 * 
 * A simple JavaScript program that prints "Hello, World!" to the console.
 * This can be run in Node.js or in a web browser's console.
 */

// Function to display the greeting
function sayHello() {
    console.log("Hello, World!");
    console.log("Welcome to JavaScript programming!");
}

// Main execution
function main() {
    sayHello();
    
    // Additional demonstration of JavaScript features
    const currentDate = new Date();
    console.log(`Current date and time: ${currentDate.toLocaleString()}`);
}

// Run the main function
main();

// Export for use in other modules (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sayHello, main };
}
