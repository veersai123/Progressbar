let running = 0;
let queue = [];

let button = document.getElementById("btn");
let container = document.getElementById("container");

button.addEventListener("click", function(){

  let wrapper = document.createElement("div");
  wrapper.className = "progress-container";

  let bar = document.createElement("div");
  bar.className = "progress-bar";

  wrapper.appendChild(bar);
  container.appendChild(wrapper);

  if(running < 3){
    start(bar);
  }else{
    queue.push(bar);
  }

});

function start(bar){

  running++;

  let progress = 0;

  let interval = setInterval(function(){

    progress += 10;
    bar.style.width = progress + "%";

    if(progress >= 100){

      clearInterval(interval);
      running--;

      if(queue.length > 0){
        let next = queue.shift();
        start(next);
      }

    }

  },1000);

}



