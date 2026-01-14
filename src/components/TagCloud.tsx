// src/components/TagCloud.tsx
interface TagCloudProps {
  tags: string[];
  selectedTags: string[];
  onTagSelect: (tag: string) => void;
}

const TagCloud = ({ tags, selectedTags, onTagSelect }: TagCloudProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <button
          key={index}
          onClick={() => onTagSelect(tag)}
          className={`px-3 py-1 rounded-full text-xs ${
            selectedTags.includes(tag)
              ? 'bg-blue-600 text-white'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default TagCloud;
