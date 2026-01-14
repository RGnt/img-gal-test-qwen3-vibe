interface TagSidebarProps {
  tags: string[];
  selectedTags: string[];
  excludedTags: string[];
  onTagSelect: (tag: string) => void;
}

const TagSidebar = ({ tags, selectedTags, excludedTags, onTagSelect }: TagSidebarProps) => {
  return (
    <div className="flex flex-col">
      {tags.map((tag, i) => (
        <span
          key={i}
          className={`text-sm ${selectedTags.includes(tag) ? 'bg-blue-100 text-blue-800' : excludedTags.includes(tag) ? 'bg-red-100 text-red-800' : 'bg-gray-200 text-gray-800'}`}
          onClick={() => onTagSelect(tag)}
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

export default TagSidebar;
