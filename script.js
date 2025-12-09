function upDate(previewPic) {
  console.log("upDate triggered:", previewPic.alt);
  const preview = document.getElementById("image");
  preview.style.backgroundImage = "url('" + previewPic.src + "')";
  preview.innerHTML = previewPic.alt;
}

function unDo() {
  console.log("unDo triggered");
  const preview = document.getElementById("image");
  preview.style.backgroundImage = "url('')";
  preview.innerHTML = "Hover over or focus on an image below to display here.";
}

function setTabIndexes() {
  console.log("setTabIndexes function running on page load");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
