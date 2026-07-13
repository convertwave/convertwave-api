// ConvertWave

console.log("ConvertWave Loaded Successfully!");

document.addEventListener("DOMContentLoaded", () => {

    alert("🎵 Welcome to ConvertWave!\n\nConvert your audio and video files quickly and easily.");

    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            console.log(button.innerText + " selected");
        });
    });

});