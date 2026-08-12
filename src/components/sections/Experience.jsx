import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import Editable from "../Editable";
import SortableList from "../SortableList";
import { Plus, Trash } from "../../icons";

function Tech({ list, edit, onChange }) {
  if (edit) {
    return (
      <input
        className="editable tech-input"
        value={list.join(", ")}
        onChange={(e) => onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
        placeholder="Tech, comma, separated"
      />
    );
  }
  if (!list.length) return null;
  return (
    <div className="tag-row">
      {list.map((t) => (
        <span className="tag" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}

export default function Experience() {
  const { data, editMode, setIn } = useStore();
  const exp = data.experience;

  return (
    <div className="timeline">
      <SortableList
        enabled={editMode}
        items={exp}
        onMove={(f, t) => setIn(["experience"], moveItem(exp, f, t))}
        className="timeline-list"
        renderItem={(j, i) => (
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="glass tl-card">
              <div className="tl-top">
                <div>
                  <h3 className="tl-role">
                    <Editable path={["experience", i, "role"]} maxLength={60} />
                  </h3>
                  <div className="tl-company">
                    <Editable path={["experience", i, "company"]} maxLength={60} />
                  </div>
                </div>
                <span className="tl-period">
                  <Editable path={["experience", i, "period"]} maxLength={30} />
                </span>
              </div>
              <p className="tl-summary">
                <Editable path={["experience", i, "summary"]} multiline maxLength={600} />
              </p>
              <Tech
                list={j.tech}
                edit={editMode}
                onChange={(tech) => setIn(["experience", i, "tech"], tech)}
              />
              {editMode && (
                <button
                  className="icon-btn danger tl-del"
                  onClick={() => setIn(["experience"], removeAt(exp, i))}
                  title="Remove entry"
                >
                  <Trash size={14} />
                </button>
              )}
            </div>
          </div>
        )}
      />
      {editMode && (
        <button
          className="btn-add block"
          onClick={() =>
            setIn(["experience"], [
              ...exp,
              { id: uid(), role: "New role", company: "Company name", period: "20XX — 20XX", summary: "Describe what you did and the impact you had.", tech: [] },
            ])
          }
        >
          <Plus size={14} /> Add role
        </button>
      )}
    </div>
  );
}