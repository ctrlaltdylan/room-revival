import { useLocation, useNavigate } from 'react-router';
import { StyleCard } from '../components/StyleCard';
import { styleMetadata } from '../data/products';
import { StyleType } from '../types';

interface LocationState {
  photoFile: File;
  photoUrl: string;
}

export function StyleSelectionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  // Redirect to intro if no photo data
  if (!state?.photoFile || !state?.photoUrl) {
    navigate('/');
    return null;
  }

  const handleStyleSelect = (style: StyleType) => {
    navigate('/results', {
      state: {
        photoFile: state.photoFile,
        photoUrl: state.photoUrl,
        selectedStyle: style,
      },
    });
  };

  const styles: Array<{ id: StyleType; name: string; description: string }> = [
    {
      id: 'modern',
      name: styleMetadata.modern.name,
      description: styleMetadata.modern.description,
    },
    {
      id: 'traditional',
      name: styleMetadata.traditional.name,
      description: styleMetadata.traditional.description,
    },
    {
      id: 'colonial',
      name: styleMetadata.colonial.name,
      description: styleMetadata.colonial.description,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col p-6">
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-center mb-2">Select your style</h1>
        <p className="text-lg text-center text-gray-600 mb-8">Pick your style</p>

        <div className="grid grid-cols-1 gap-4">
          {styles.map((style) => (
            <StyleCard
              key={style.id}
              id={style.id}
              name={style.name}
              description={style.description}
              onSelect={handleStyleSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
