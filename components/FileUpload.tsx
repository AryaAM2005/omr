
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface FileUploadProps {
  onFileChange: (file: File | null) => void;
  imageUrl: string | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, imageUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    onFileChange(file || null);
  };
  
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    onFileChange(file || null);
    event.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.currentTarget.classList.add('border-blue-500', 'bg-blue-50');
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.currentTarget.classList.remove('border-blue-500', 'bg-blue-50');
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col">
      <label className="text-lg font-semibold text-slate-700 mb-2">1. Upload OMR Sheet</label>
      <div
        className="relative border-2 border-dashed border-slate-300 rounded-lg p-4 h-64 flex flex-col justify-center items-center text-center cursor-pointer hover:border-blue-400 transition-colors duration-300"
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/jpeg, image/png"
          className="hidden"
        />
        {imageUrl ? (
          <img src={imageUrl} alt="OMR Preview" className="max-h-full max-w-full object-contain rounded-md" />
        ) : (
          <div className="text-slate-500">
            <UploadIcon className="w-12 h-12 mx-auto mb-2 text-slate-400" />
            <p className="font-semibold">Click to upload or drag & drop</p>
            <p className="text-sm">PNG or JPG</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
