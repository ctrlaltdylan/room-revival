import { Button } from '@shopify/shop-minis-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { PhotoUpload } from '../components/PhotoUpload';

export function IntroPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handlePhotoSelect = (file: File, url: string) => {
    setSelectedFile(file);
    setPreviewUrl(url);
  };

  const handleContinue = () => {
    if (selectedFile && previewUrl) {
      // Navigate to style selection with the photo data
      navigate('/styles', {
        state: {
          photoFile: selectedFile,
          photoUrl: previewUrl,
        },
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col p-6">
      <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
        <h1 className="text-4xl font-bold text-center mb-4">Room Revival</h1>
        <p className="text-lg text-center text-gray-600 mb-8">
          Revive any room with curated products based on your style
        </p>

        <div className="w-full mb-6">
          <PhotoUpload onPhotoSelect={handlePhotoSelect} />
        </div>

        {selectedFile && (
          <Button onClick={handleContinue} className="w-full h-12">
            Continue to Style Selection
          </Button>
        )}
      </div>
    </div>
  );
}
