import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import SortableList from "../SortableList";
import { Plus, Trash, iconFor } from "../../icons";

export default function Social() {
  const { data, editMode, setIn } = useStore();
  const social = data.social;

  return (
    <div className="social-wrap">
      <SortableList
        enabled={editMode}
        items={social}
        onMove={(f, t) => setIn(["social"], moveItem(social, f, t))}
        className="social-list"
        renderItem={(s, i) => {
          const Icon = iconFor(s.label);
          if (!editMode) {
            return (
              <a className="glass social-item" href={s.url} target="_blank" rel="noreferrer">
                <Icon size={17} />
                <span className="social-label">{s.label}</span>
              </a>
            );
          }
          return (
            <div className="glass social-edit">
              <Icon size={17} />
              <input
                className="editable social-label-input"
                value={s.label}
                maxLength={30}
                onChange={(e) => setIn(["social", i, "label"], e.target.value)}
                placeholder="Label"
              />
              <input
                className="editable social-url-input"
                value={s.url}
                onChange={(e) => setIn(["social", i, "url"], e.target.value)}
                placeholder="https://..."
              />
              <button
                className="icon-btn danger"
                onClick={() => setIn(["social"], removeAt(social, i))}
                title="Remove link"
              >
                <Trash size={14} />
              </button>
            </div>
          );
        }}
      />
      {editMode && (
        <button
          className="btn-add"
          onClick={() => setIn(["social"], [...social, { id: uid(), label: "New link", url: "https://" }])}
        >
          <Plus size={14} /> Add link
        </button>
      )}
    </div>
  );
}