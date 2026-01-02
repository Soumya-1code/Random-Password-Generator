function generatePassword() {
    var length = document.getElementById("length").value;

    var upper = document.getElementById("uppercase").checked;
    var lower = document.getElementById("lowercase").checked;
    var number = document.getElementById("numbers").checked;
    var symbol = document.getElementById("symbols").checked;

    var upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var lowerChars = "abcdefghijklmnopqrstuvwxyz";
    var numberChars = "0123456789";
    var symbolChars = "!@#$%^&*()";

    var allChars = "";

    if (upper) allChars += upperChars;
    if (lower) allChars += lowerChars;
    if (number) allChars += numberChars;
    if (symbol) allChars += symbolChars;

    if (allChars === "") {
        alert("Please select at least one option");
        return;
    }

    var password = "";

    for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    document.getElementById("result").value = password;
}
