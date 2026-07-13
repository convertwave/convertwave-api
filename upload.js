// ConvertWave Upload Service

async function uploadFile(file, endpoint) {

    const formData = new FormData();
    formData.append("file", file);

    try {

        const response = await fetch(API.BASE_URL + endpoint, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Upload failed");
        }

        const blob = await response.blob();

        return URL.createObjectURL(blob);

    } catch (error) {

        alert("Error: " + error.message);

        return null;
    }
}