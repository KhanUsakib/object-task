const colors = {
    red: "#ff0000",
    green: "#00ff00",
    blue: "#0000ff",
    "golden rod": '#daa520'
};

console.log(colors["golden rod"]); // Output: #daa520

//console.log(colors.'golden rod');// SyntaxError: Unexpected string.colors.'golden rod' কাজ করবে না, কারণ dot notation-এ প্রোপার্টি নাম অবশ্যই একটি valid JavaScript identifier হতে হবে।