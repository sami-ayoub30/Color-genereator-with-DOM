var colorBox = document.getElementById("colorBox");
var generateBtn = document.getElementById("generateBtn");
var copyBtn = document.getElementById("copyBtn");
var webColor = document.getElementById("webColor");

function getRandomColor() {
    return '#' + Math.floor(Math.random()*16777215).toString(16) 
};

//add event click//

generateBtn.addEventListener("click",function() {
    var randomColor = getRandomColor();
    colorBox.style.backgroundColor = randomColor;
    colorBox.innerHTML = randomColor;
    colorBox.style.boxShadow = "0px 4px 24px " + randomColor;   
}); 

//add event laodng//
document.addEventListener("DOMContentLoaded", function() {
    var randomColor = getRandomColor();
    colorBox.style.backgroundColor = randomColor;
    colorBox.innerHTML = randomColor;
    colorBox.style.boxShadow = "0px 4px 24px " + randomColor;
});

//add event copy//
copyBtn.addEventListener("click", function() {
var colorCode = colorBox.innerHTML;
navigator.clipboard.writeText(colorCode).then(function() {
    alert("color code was copied to clipboard:" + colorCode);
}, function(err) {
    console.error("could not copy text: ", err);
});
});

//add event web color//
webColor.addEventListener("input", function() {
    var selectedColor = webColor.value;
    pageBody.style.backgroundColor = selectedColor;
    pageBody.innerHTML = selectedColor;
});