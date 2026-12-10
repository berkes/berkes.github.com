for (zoomLink of document.querySelectorAll("a.zoomimage")) {
  zoomLink.addEventListener("click", function (e) {
    // find the accompanying "dialog" based on the data-dialog attr in the a tag. Then open that dialog
    const dialog = document.getElementById("zoomimage-" + this.dataset.dialog);
    if (!dialog) {
      console.warn("No dialog found for zoomimage link #zoomimage-" + this.dataset.dialog);
      return;
    }

    dialog.showModal();

    dialog.addEventListener("click", function (e) {
      dialog.close();
    });
  });
}
