// Simple interaction handles for the UI elements
document.addEventListener("DOMContentLoaded", () => {
    
    // Select elements
    const dropdownBtn = document.getElementById("dropdownToggle");
    const profilePic = document.querySelector(".profile-pic-placeholder");
    const hintBubble = document.querySelector(".hint-bubble");

    // Toggle dropdown action
    dropdownBtn.addEventListener("click", () => {
        alert("More options menu triggered!");
    });

    // Handle Profile Picture click
    profilePic.addEventListener("click", () => {
        alert("Opening camera / gallery to upload image.");
    });

    // Make the speech bubble disappear when clicked
    hintBubble.addEventListener("click", () => {
        hintBubble.style.display = "none";
    });
});