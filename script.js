document.querySelector("#push").onclick = function () {
  if (document.querySelector("#newtask input").value.length == 0) {
    alert("Please Enter s Task");
  } else {
    document.querySelector("#tasks").innerHTML += `
    <div class="task">
        <span id="taskname">
            ${document.querySelector("#newtask input").value}
        </span>
        <button class="delete">
       <i class="fa-duotone fa-solid fa-trash-can" style="--fa-primary-color: rgb(234, 192, 192); --fa-secondary-color: rgb(173, 132, 132);"></i>
        </button>
    </div> `;

    var current_tasks = document.querySelectorAll(".delete");
    for (var i = 0; i < current_tasks.length; i++) {
      current_tasks[i].onclick = function () {
        this.parentNode.remove();
      };
    }
  }
  var tasks = document.querySelectorAll(".task");
  for (var i = 0; i < tasks.length; i++) {
    tasks[i].onclick = function () {
      this.classList.toggle("completed");
    };
  }

  document.querySelector("#newtask input").value = "";
};
