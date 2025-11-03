import { Button } from '@shopify/shop-minis-react';
import { useState, useRef } from 'react';

interface PhotoUploadProps {
  onPhotoSelect: (file: File, previewUrl: string) => void;
}

export function PhotoUpload({ onPhotoSelect }: PhotoUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onPhotoSelect(file, url);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {previewUrl ? (
        <div className="space-y-4">
          <img
            src={previewUrl}
            alt="Room preview"
            className="w-full rounded-lg object-cover"
            style={{ maxHeight: '400px' }}
          />
          <button
            onClick={handleButtonClick}
            className="w-full text-center text-sm text-gray-500 hover:text-gray-700 underline py-2"
          >
            Retake the photo
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
          <svg
            className="w-16 h-16 mb-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <Button onClick={handleButtonClick} className="w-full">
            Upload Room Photo
          </Button>
        </div>
      )}
    </div>
  );
}
