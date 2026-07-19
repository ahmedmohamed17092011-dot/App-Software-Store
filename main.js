function startDownload(checkbox, fileUrl) {
    if (!checkbox.checked) return;
    checkbox.disabled = true;

    setTimeout(() => {
        if (fileUrl) {
            const link = document.createElement('a');
            const decodedUrl = decodeURIComponent(fileUrl);
            link.href = decodedUrl;
            link.download = decodedUrl.substring(decodedUrl.lastIndexOf('/') + 1);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }, 3500);
}