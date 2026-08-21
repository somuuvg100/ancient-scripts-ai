import React, { useRef, useState } from 'react';
import './ImageUpload.css';

interface Props {
  onSelectImage: (file: File) => void;
}

const ImageUpload: React.FC<Props> = ({ onSelectImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onSelectImage(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="upload-container glass-panel fade-in">
      <div 
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="upload-icon">📄</div>
        <h2>Upload Ancient Script</h2>
        <p>Drag and drop a photograph or scan, or click to browse</p>
        <input 
          type="file" 
          hidden 
          ref={fileInputRef} 
          accept="image/*"
          onChange={(e) => e.target.files && onSelectImage(e.target.files[0])}
        />
        <button className="btn-primary mt-4">Select File</button>
      </div>
    </div>
  );
};

export default ImageUpload;
