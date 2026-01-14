// src/components/FilterPanel.tsx
import { type FilterState } from '../types';
import TagCloud from './TagCloud';

interface FilterPanelProps {
    filters: FilterState;
    setFilters: (filters: FilterState) => void;
    tags: string[];
}

const FilterPanel = ({ filters, setFilters, tags }: FilterPanelProps) => {
    const handleTagChange = (tag: string) => {
        setFilters({
            ...filters,
            tags: filters.tags.includes(tag)
                ? filters.tags.filter(t => t !== tag)
                : [...filters.tags, tag]
        });
    };


    return (
        <div className="mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search by caption..."
                        className="w-full px-4 py-2 border rounded-lg"
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    />
                </div>
                <div className="flex-1">
                    <select
                        className="w-full px-4 py-2 border rounded-lg"
                        value={filters.rating}
                        onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                    >
                        <option value="">All Ratings</option>
                        <option value="1">1 Star</option>
                        <option value="2">2 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="5">5 Stars</option>
                    </select>
                </div>
            </div>
            <div className="mt-4">
                <TagCloud
                    tags={tags}
                    selectedTags={filters.tags}
                    onTagSelect={handleTagChange}
                />
            </div>
        </div>
    );
};

export default FilterPanel;
