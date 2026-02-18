const fileInput = document.getElementById("fileInput");
const btn = document.getElementById("uploadBtn");
const status = document.getElementById("status");
const preview = document.getElementById("preview");

btn.addEventListener("click", () => {
  const file = fileInput.files[0];

  if (!file) {
    status.textContent = "Selecciona una imagen";
    return;
  }

  if (!file.type.startsWith("image/")) {
    status.textContent = "El archivo debe ser una imagen";
    return;
  }

  btn.disabled = true;
  status.textContent = "Subiendo...";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "imagenes_publicas");

  fetch("https://api.cloudinary.com/v1_1/drwce5cvr/image/upload", {
    method: "POST",
    body: formData,
  })
    .then((res) => res.json())
    .then((data) => {
      status.textContent = "Subida exitosa";
      preview.src = data.secure_url;
      preview.style.display = "block";
    })
    .catch((err) => {
      status.textContent = "Error al subir";
      console.error(err);
    })
    .finally(() => {
      btn.disabled = false;
    });
});
