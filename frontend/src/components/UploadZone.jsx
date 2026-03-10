import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';

const UploadZone = ({ onUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.tif', '.tiff']
    },
    maxFiles: 1
  });

  return (
    <div 
      {...getRootProps()} 
      className={`glass-panel p-10 md:p-16 border-2 border-dashed cursor-pointer transition-all duration-300 group
        ${isDragActive ? 'border-brand-primary bg-brand-primary/10 scale-105' : 'border-dark-border hover:border-brand-primary/50 hover:bg-dark-bg/50'}
      `}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className={`p-4 rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-primary/20
           ${isDragActive ? 'bg-brand-primary/30 text-brand-primary animate-pulse' : 'bg-dark-border/50 text-slate-400'}
        `}>
          <Upload className="w-10 h-10" />
        </div>
        
        <div>
          <p className="text-xl font-semibold text-slate-200">
            {isDragActive ? "Drop satellite image here..." : "Drag & drop satellite tile"}
          </p>
          <p className="text-slate-400 mt-2 text-sm">
            or <span className="text-brand-primary font-medium hover:underline">browse files</span> (JPEG, PNG, GeoTIFF)
          </p>
        </div>
      </div>
    </div>
  );
};

export default UploadZone;
