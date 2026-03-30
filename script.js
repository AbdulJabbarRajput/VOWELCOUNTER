function checkVowels() {
    const text = document.getElementById("inputText").value;
    const resultSpan = document.querySelector("#result span");
    
    // Regular expression: g = global, i = case-insensitive
    const matches = text.match(/[aeiou]/gi);
    
    // If matches is null, count is 0, otherwise it's the length of the array
    const count = matches ? matches.length : 0;
    
    resultSpan.innerText = count;
}