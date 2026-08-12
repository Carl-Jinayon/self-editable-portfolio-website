import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import Editable from "../Editable";
import SortableList from "../SortableList";
import { Plus, Trash } from "../../icons";

export default function Skills() {
  const { data, editMode, setIn } = useStore();
  const cats = data.skills;

  return (
    <div className="skill-cats">
      <SortableList
        enabled={editMode}
        items={cats}
        onMove={(f, t) => setIn(["skills"], moveItem(cats, f, t))}
        className="skill-cat-list"
        renderItem={(cat, ci) => (
          <div className="glass skill-cat">
            <div className="skill-cat-head">
              <Editable path={["skills", ci, "name"]} className="skill-cat-name" maxLength={40} />
              {editMode && (
                <>
                  <span className="cat-count">
                    {cat.items.length} skill{cat.items.length === 1 ? "" : "s"}
                  </span>
                  <button
                    className="icon-btn danger"
                    onClick={() => setIn(["skills"], removeAt(cats, ci))}
                    title="Delete category"
                  >
                    <Trash size={14} />
                  </button>
                </>
              )}
            </div>
            <SortableList
              enabled={editMode}
              items={cat.items}
              onMove={(f, t) => setIn(["skills", ci, "items"], moveItem(cat.items, f, t))}
              className="skill-item-list"
              renderItem={(s, si) => (
                <div className="skill-row">
                  <div className="skill-info">
                    {editMode ? (
                      <input
                        className="editable skill-name-input"
                        value={s.name}
                        maxLength={40}
                        onChange={(e) => setIn(["skills", ci, "items", si, "name"], e.target.value)}
                      />
                    ) : (
                      <span className="skill-name">{s.name}</span>
                    )}
                  </div>
                  {editMode ? (
                    <span className="skill-level-edit">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={s.level}
                        onChange={(e) => setIn(["skills", ci, "items", si, "level"], Number(e.target.value))}
                      />
                      <em>{s.level}</em>
                      <button
                        className="icon-btn danger"
                        onClick={() => setIn(["skills", ci, "items"], removeAt(cat.items, si))}
                        title="Remove skill"
                      >
                        <Trash size={14} />
                      </button>
                    </span>
                  ) : (
                    <span className="skill-bar-wrap">
                      <span className="skill-bar">
                        <span className="skill-fill" style={{ "--w": `${s.level}%` }} />
                      </span>
                      <span className="skill-level">{s.level}%</span>
                    </span>
                  )}
                </div>
              )}
            />
            {editMode && (
              <button
                className="btn-add"
                onClick={() => setIn(["skills", ci, "items"], [...cat.items, { id: uid(), name: "New skill", level: 50 }])}
              >
                <Plus size={14} /> Add skill
              </button>
            )}
          </div>
        )}
      />
      {editMode && (
        <button className="btn-add block" onClick={() => setIn(["skills"], [...cats, { id: uid(), name: "New category", items: [] }])}>
          <Plus size={14} /> Add category
        </button>
      )}
    </div>
  );
}