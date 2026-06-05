document.getElementById("addTask").addEventListener("click", function () {

    // Input value lena
    let task = document.getElementById("taskInput").value;

    // Empty task check
    if (task.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    // New li create karna
    let li = document.createElement("li");

    // Task text create karna
    let span = document.createElement("span");
    span.textContent = task;

    // Delete button create karna
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete button style class
    deleteBtn.classList.add("delete-btn");

    // Task complete toggle
    span.addEventListener("click", function () {
        li.classList.toggle("done");
    });

    // Delete task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // li me span aur button add karna
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // List me add karna
    document.getElementById("taskList").appendChild(li);

    // Input clear karna
    document.getElementById("taskInput").value = "";
});