function upDate(previewPic) {
    console.log("Preview event triggered");
    console.log("Alt text: " + previewPic.alt);
    console.log("Image source: " + previewPic.src);

    document.getElementById("image").textContent =
        previewPic.alt;

    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo() {
    document.getElementById("image").style.backgroundImage =
        "url('')";

    document.getElementById("image").textContent =
        "Hover over an image below to display here.";
}

function addTabFocus() {
    console.log("Page loaded. Adding tabindex attributes.");

    let images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to: " + images[i].alt);
    }
}