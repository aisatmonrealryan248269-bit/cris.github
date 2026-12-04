
function openProject(image, title) {
    const modal = document.getElementById("projectModal");
    const projectImage = document.getElementById("projectImage");

    document.getElementById("projectTitle").textContent = title;

    projectImage.src = image;

    modal.style.display = "flex";
}

function closeProject() {
    document.getElementById("projectModal").style.display = "none";
}


document.getElementById("projectModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeProject();
    }
});
