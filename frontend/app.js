function uploadFile() {

    const fileInput = document.getElementById("fileInput");
    const message = document.getElementById("message");

    if (!fileInput.files.length) {
        message.innerText = "Please select a file.";
        return;
    }

    const file = fileInput.files[0];

    message.innerText =
        "Selected file: " + file.name;
}
