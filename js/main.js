// var button1 = document.getElementById('btn1');
// button1.onclick = function(){
//     alert("Hellooooo");
// }

var firstButton = document.querySelector('button');
firstButton.onclick = function(){
    alert("Helllooooooo2");
}

button1.addEventListener('click',function(){
    alert("Hello from shkolla digjitale");
});

button1.addEventListener('click',function(){
    console.log("Hello hello");
});

button1.addEventListener('click',function(){
    console.log("Hello2 hello2");
});

var button3 = document.getElementById('btn3');
var button4 = document.getElementById('btn4');
var button5 = document.getElementById('btn5');

button3.onmouseover = function(){
    alert("onmouseover");
}

button4.onmouseleave = function(){
    alert("onmouseleave");
}

button5.onmousewheel = function(){
    alert("onmousewheel");
}