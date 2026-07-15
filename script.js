<script>
const convertBtn = document.getElementById("convertBtn");
const fileInput = document.getElementById("fileInput");
const downloadLink = document.getElementById("downloadLink");

convertBtn.addEventListener("click", async () => {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please choose an MP3 file.");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    convertBtn.disabled = true;
    convertBtn.innerText = "Converting...";

    try {

        // Replace this URL with your Railway backend URL
        const response = await fetch("https://YOUR-RAILWAY-URL.up.railway.app/convert/mp3-to-wav", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {

            downloadLink.href = "https://YOUR-RAILWAY-URL.up.railway.app" + data.download;
            downloadLink.style.display = "inline-block";

            alert("Conversion completed!");

        } else {
            alert(data.message || "Conversion failed.");
        }

    } catch (error) {

        alert("Unable to connect to the server.");
        console.error(error);

    }

    convertBtn.disabled = false;
    convertBtn.innerText = "🔄 Convert to WAV";

});
</script>