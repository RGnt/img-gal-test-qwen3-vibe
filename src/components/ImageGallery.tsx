// src/components/ImageGallery.tsx
import type { Image } from '../types';

interface ImageGalleryProps {
  images: Image[];
  onSelectImage: (image: Image) => void;
}

const ImageGallery = ({ images, onSelectImage }: ImageGalleryProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <div 
          key={index} 
          className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
          onClick={() => onSelectImage(image)}
        >
          <img 
            src={image.imagePath} 
            alt={image.caption} 
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Rating: {image.rating}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
