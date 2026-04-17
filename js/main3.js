var btnCircle = document.getElementById("btnCircle");
var btnRect = document.getElementById("btnRect");
var btnTriangle = document.getElementById("btnTriangle");

var circle = document.getElementById("circle");
var rect = document.getElementById("rect");
var triangle = document.getElementById("triangle");

btnCircle.onclick = function() {
    circle.setAttribute("class", "shape_circle");
    rect.setAttribute("class", "");
    triangle.setAttribute("class", "");
};

btnRect.onclick = function() {
    rect.setAttribute("class", "shape_rect");
    circle.setAttribute("class", "");
    triangle.setAttribute("class", "");
};

btnTriangle.onclick = function() {
    triangle.setAttribute("class", "shape_triangle");
    circle.setAttribute("class", "");
    rect.setAttribute("class", "");
};