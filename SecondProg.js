//write function that reverse a string
function reverseString(str) {
  let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
// test the function
console.log(reverseString("hello world")); // should return "dlrow olleh"
console.log(reverseString("JavaScript")); // should return "tpircSavaJ"
console.log(reverseString("12345")); // should return "54321"
        