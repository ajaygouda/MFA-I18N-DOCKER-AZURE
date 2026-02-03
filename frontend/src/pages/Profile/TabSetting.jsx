import React, { useState } from "react";
import "./profile.scss";

export default function TabSetting() {
  const [fileContent, setFileContent] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        setFileContent(json);
      } catch (err) {
        alert("Invalid JSON file", err.message);
      }
    };
    reader.readAsText(file);
  };

  const handleUpload = async () => {
    // eslint-disable-next-line no-debugger
    debugger
    if (!fileContent) return;

    const res = await fetch("http://localhost:5000/api/translations/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fileContent),
      include: "credentials",
    });
    if (res.ok) {
      setFileContent(null);
      alert("Translations uploaded successfully");
    }
  };

  return (
    <div className="upload">
      <input
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="upload__input"
      />
      <button
        onClick={handleUpload}
        className="upload__button"
      >
        Upload
      </button>
    </div>

  );
}
