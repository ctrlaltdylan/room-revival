import { Button } from '@shopify/shop-minis-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { PhotoUpload } from '../components/PhotoUpload';
import modernLivingRoom from '../assets/intro/modern_living_room.jpg';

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
    <div className="min-h-screen flex flex-col relative">
      {/* Background Image with Blur */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${modernLivingRoom})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(10px)',
        }}
      />

      {/* Stronger dark overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-black/50" />

      {/* Content */}
      <div className="flex-1 flex flex-col p-6 relative z-10">
        <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full">
          {/* Text container with semi-transparent background */}
          <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 mb-8 w-full">
            <h1 className="text-4xl font-bold text-center mb-3 text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
              Room Revival
            </h1>
            <p className="text-lg text-center text-white" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
              Revive any room with curated products based on your style
            </p>
          </div>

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
    </div>
  );
}
