function DownloadBtn({ emoji, svgUrl, selectedType }) {
  const handleDownload = async () => {
    try {
      let blob = "";
      let fileName = "";

      if (selectedType === "PNG Emojis") {
        const canvas = document.createElement("canvas");
        const size = 128;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        // Optional: fill background transparent
        ctx.clearRect(0, 0, size, size);

        // Draw emoji in center
        ctx.font = `${size * 0.8}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(emoji, size / 2, size / 2);

        // Convert canvas to blob
        blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, "image/png")
        );
        fileName = `${emoji}.png`;
        console.log("png working");
      } else {
        // --- Create SVG on the fly ---
        const svgContent = `
          <svg xmlns="http://www.w3.org/2000/svg" width="128" height="128">
            <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="100">
              ${emoji}
            </text>
          </svg>
        `;

        blob = new Blob([svgContent], { type: "image/svg+xml" });
        fileName = `${emoji}.svg`;
      }

      // Trigger download
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log("SVG working");
    } catch (error) {
      console.error("Download failed", error);
    }
  };
  return (
    <button onClick={handleDownload} className="btn">
      Download {selectedType}
    </button>
  );
}

export default DownloadBtn;
