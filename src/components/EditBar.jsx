import { useStore } from "../context";
import { SECTION_META } from "../sections";
import { Check, Eye, EyeOff, Grip } from "../icons";

export default function EditBar() {
  const { data, patch, editMode, setEditMode, reset } = useStore();
  if (!editMode) return null;

  const toggleHidden = (key) => {
    const hidden = data.hiddenSections.includes(key)
      ? data.hiddenSections.filter((h) => h !== key)
      : [...data.hiddenSections, key];
    patch({ hiddenSections: hidden });
  };

  return (
    <div className="edit-bar">
      <div className="edit-tip">
        Drag <Grip size={14} /> to reorder · click text to edit · press <kbd>E</kbd> to exit
      </div>
      <div className="edit-eyes">
        {SECTION_META.map((m) => {
          const off = data.hiddenSections.includes(m.key);
          return (
            <button
              key={m.key}
              className={`eye-chip ${off ? "off" : "on"}`}
              onClick={() => toggleHidden(m.key)}
              title={off ? "Show section" : "Hide section"}
            >
              {off ? <EyeOff size={13} /> : <Eye size={13} />}
              {m.label}
            </button>
          );
        })}
      </div>
      <button
        className="btn btn-reset"
        onClick={() => {
          if (window.confirm("Reset all content to the original placeholder data? This cannot be undone.")) {
            reset();
          }
        }}
      >
        Reset
      </button>
      <button className="btn btn-primary" onClick={() => setEditMode(false)}>
        <Check size={15} /> Done editing
      </button>
    </div>
  );
}