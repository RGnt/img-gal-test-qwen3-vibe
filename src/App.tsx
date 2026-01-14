import type { Image, FilterState } from './types';
import { useState, useEffect, useMemo } from 'react';
import ImageGallery from './components/ImageGallery';
import Modal from './components/Modal';
import TagSidebar from './components/TagSidebar';
import Pagination from './components/Pagination';

const App = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    tags: [],
    excludedTags: [],
    rating: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch data from public/data.json
  const [images, setImages] = useState<Image[]>([]);
  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(data => {
        setImages(data.images);
      });
  }, []);

  // Filter and paginate
  const filteredImages = useMemo(() => {
    return images.filter(image => {
      const matchesSearch = image.caption.toLowerCase().includes(filters.search.toLowerCase());
      const matchesTags = filters.tags.length === 0 || 
                         image.tags.some(tag => filters.tags.includes(tag) && !filters.excludedTags.includes(tag));
      const matchesRating = filters.rating === '' || 
                           image.rating === filters.rating;
      return matchesSearch && matchesTags && matchesRating;
    });
  }, [images, filters]);

  const paginatedImages = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredImages.slice(start, end);
  }, [filteredImages, currentPage, itemsPerPage]);

  // Unique tags for sidebar
  const uniqueTags = useMemo(() => {
    return images.flatMap(img => img.tags).filter(
      (tag, i, arr) => arr.indexOf(tag) === i
    );
  }, [images]);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleLeftNavigation = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex - 1 + filteredImages.length) % filteredImages.length
    );
  };

  const handleRightNavigation = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % filteredImages.length
    );
  };

  const onTagSelect = (tag: any) => {
    setFilters(prev => {
      if (prev.tags.includes(tag)) {
        // Remove from included and add to excluded
        return {
          ...prev,
          tags: prev.tags.filter(t => t !== tag),
          excludedTags: [...prev.excludedTags, tag]
        };
      } else if (prev.excludedTags.includes(tag)) {
        // Remove from excluded and add to included
        return {
          ...prev,
          excludedTags: prev.excludedTags.filter(t => t !== tag),
          tags: [...prev.tags, tag]
        };
      } else {
        // Add to included
        return {
          ...prev,
          tags: [...prev.tags, tag]
        };
      }
    });
  };

  return (
    <div className="container mx-auto p-4">
      {/* Header Bar */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gallery App</h1>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {isSidebarOpen ? 'Hide Tags' : 'Show Tags'}
        </button>
      </header>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Main Gallery */}
        <div className="flex-1">
          <ImageGallery 
            images={paginatedImages} 
            onSelectImage={(image) => {
              const index = filteredImages.findIndex(img => img.imagePath === image.imagePath);
              setCurrentImageIndex(index);
              setIsModalOpen(true);
            }}
          />
          <Pagination 
            currentPage={currentPage} 
            totalPages={Math.ceil(filteredImages.length / itemsPerPage)} 
            setCurrentPage={setCurrentPage} 
          />
        </div>

        {/* Sidebar Panel */}
        {isSidebarOpen && (
          <div className="w-full sm:w-64 bg-gray-100 p-4 rounded-lg">
            <TagSidebar 
              tags={uniqueTags} 
              selectedTags={filters.tags} 
              excludedTags={filters.excludedTags} 
              onTagSelect={onTagSelect}
            />
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <Modal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          filteredImages={filteredImages} 
          currentImageIndex={currentImageIndex} 
          handleLeftNavigation={handleLeftNavigation} 
          handleRightNavigation={handleRightNavigation} 
        />
      )}
    </div>
  );
};

export default App;
