// Student Number: 223144685

var makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

var cars = [
    { name: "kombi", type: "Cars",   make: "VW",     images: ["kombi.jpg"] },
    { name: "ModelA", type: "Cars",   make: "Ford",   images: ["ModelA.jpg"] },
    { name: "BMW507", type: "Sedan",  make: "BMW",    images: ["BMW507.jpg"] },
    { name: "Mk4Supra", type: "Sedan",  make: "Toyota", images: ["Mk4Supra.jpg"] },
    { name: "Audi80", type: "Sedan",  make: "Audi",   images: ["Audi80.jpg"] },
    { name: "CClass", type: "Sedan",  make: "Benz",   images: ["Cclass.jpg"] },
    { name:"3Series", type: "Coupe",  make: "BMW",    images: ["3Series.jpg"] },
    { name: "Hilux", type: "Bakkie", make: "Toyota", images: ["Hilux.jpg"] }
];


var presentCar;
var guessCount = 0;
var totalCount = 0;


window.onload = function() {
    populateMakes();
    loadRandomCar();

    //document.getElementById("guess-btn").remove();

    document.getElementById("guess-btn").addEventListener("click",handleGuess);
};

function populateMakes() {
    var dropdown = document.getElementById("make-list");

    for (var i = 0; i < makes.length; i++) {
        var option = document.createElement("option");
        option.value = makes[i];
        option.text = makes[i];
        dropdown.appendChild(option);
    }
}

function loadRandomCar() {
    var randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];

    
    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;

    
    var imgElement = document.getElementById("car-img");
    if (currentCar.images.length === 1) {
        imgElement.src = currentCar.images[0];
    }
}


function handleGuess() {

    var selectedMake = document.getElementById("make-list").value;

    if (selectedMake === currentCar.make) {
        correctCount++;
        document.getElementById("correct").textContent = correctCount;
    }

    totalCount++;
    document.getElementById("total").textContent = totalCount;

    loadRandomCar();
}