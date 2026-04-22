function blendSurname() {
    var surname = document.getElementById("surname").value;
    var outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

   
    if (surname === "") {
        alert(" You have not entered anything. Please enter a surname!");
        return;
    }

    var font = document.getElementById("font").value;

    var color = document.getElementById("textColor").value;

    var fontSize = document.getElementById("fontSize").value || 16;

    var spacing = document.getElementById("spacingSlider").value;

    var letterSize = document.getElementById("spacingSlider").value;

    var position = "seq";
    if (document.getElementById("random").checked) {
        position = "rand";
    } else if (document.getElementById("reverse").checked) {
        position = "rev";
    }

    if (position === "rev") {
        surname = surname.split("").reverse().join("");
    }

    for (var i = 0; i < surname.length; i++) {

        var letterSpan = document.createElement("span");

        letterSpan.style.fontFamily = font;

        letterSpan.style.color = color;

        letterSpan.style.fontSize = fontSize + "px";

        letterSpan.style.letterSpacing = spacing + "px";

        letterSpan.style.position = "absolute";

        if (position === "seq" || position === "rev") {
            var coord = (i + 1) * 15;
            letterSpan.style.left = coord + "px";
            letterSpan.style.top = coord + "px";

        } else if (position === "rand") {
            letterSpan.style.left = Math.floor(Math.random() * 300) + "px";
            letterSpan.style.top = Math.floor(Math.random() * 100) + "px";
        }
        
        letterSpan.textContent = surname[i];

        outputDiv.appendChild(letterSpan);
    }
}

function applyStyle() {
    var color = document.getElementById("textColor").value;
    var fontSize = document.getElementById("fontSize").value;

    var letters = document.querySelectorAll("#output span");

    for (var i = 0; i < letters.length; i++) {
        letters[i].style.color = color;
        letters[i].style.fontSize = fontSize;
    }
}