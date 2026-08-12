import { useStore } from "../context";
import { Grip } from "../icons";

export default function SectionFrame({ name, index, label, dragging, onSecStart, onSecEnd, children }) {
  const { editMode, data, setIn } = useStore();
  const hidden = data.hiddenSections.includes(name);
  const restore = () => setIn(["hiddenSections"], data.hiddenSections.filter((h) => h !== name));

  if (hidden && !editMode) return null;

  if (hidden && editMode) {
    return (
      <div className={`section reveal ${dragging ? "section-dragging" : ""}`} data-sec>
        <div className="sec-head hidden-head">
          <span
            className="sec-grip"
            draggable
            onDragStart={(e) => onSecStart(e, name)}
            onDragEnd={onSecEnd}
            title="Drag to reorder"
          >
            <Grip />
          </span>
          <span className="sec-num">{String(index + 1).padStart(2, "0")}</span>
          <span className="hidden-title">{label}</span>
          <span className="hidden-badge">hidden</span>
          <span className="sec-rule" />
          <button className="btn btn-ghost btn-sm" onClick={restore}>
            Show
          </button>
        </div>
      </div>
    );
  }

  return (
    <section
      id={name}
      className={`section reveal ${editMode ? "section-edit" : ""} ${dragging ? "section-dragging" : ""}`}
      data-sec
    >
      <div className="sec-head">
        <span
          className="sec-grip"
          draggable={editMode}
          onDragStart={(e) => onSecStart(e, name)}
          onDragEnd={onSecEnd}
          title="Drag to reorder"
        >
          <Grip />
        </span>
        <span className="sec-num">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="sec-title">{label}</h2>
        <span className="sec-rule" />
      </div>
      <div className="sec-body">{children}</div>
    </section>
  );
}