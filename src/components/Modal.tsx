// src/components/Modal.tsx
import type { Image } from '../types';
import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  filteredImages: Image[];
  currentImageIndex: number;
  handleLeftNavigation: () => void;
  handleRightNavigation: () => void;
}

const Modal = ({ 
  isOpen, 
  onClose, 
  filteredImages, 
  currentImageIndex, 
  handleLeftNavigation, 
  handleRightNavigation 
}: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleLeftNavigation();
      } else if (e.key === 'ArrowRight') {
        handleRightNavigation();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleLeftNavigation, handleRightNavigation]);

  if (!isOpen || filteredImages.length === 0) return null;

  const currentImage = filteredImages[currentImageIndex];

  return (
    <div className="fixed inset-0 bg-slate-900 bg-opacity-75 flex items-center justify-center z-50">
      <div 
        className="relative w-full h-full max-h-full max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-2xl"
          aria-label="Close modal"
        >
          &times;
        </button>
        {/* Tags displayed above the image */}
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {currentImage.tags.slice(0, 5).map((tag, i) => (
              <span
                key={i}
                className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        {/* Image container with constraints */}
        <div className="relative w-full h-full max-h-full max-w-full">
          <img
            src={currentImage.imagePath}
            alt={currentImage.caption}
            className="w-full h-auto object-contain max-h-full max-w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Modal;
