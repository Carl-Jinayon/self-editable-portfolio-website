import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import Editable from "../Editable";
import SortableList from "../SortableList";
import { Plus, Trash } from "../../icons";

export default function Education() {
  const { data, editMode, setIn } = useStore();
  const edu = data.education;

  return (
    <div className="timeline">
      <SortableList
        enabled={editMode}
        items={edu}
        onMove={(f, t) => setIn(["education"], moveItem(edu, f, t))}
        className="timeline-list"
        renderItem={(e, i) => (
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="glass tl-card">
              <div className="tl-top">
                <div>
                  <h3 className="tl-role">
                    <Editable path={["education", i, "degree"]} maxLength={70} />
                  </h3>
                  <div className="tl-company">
                    <Editable path={["education", i, "school"]} maxLength={70} />
                  </div>
                </div>
                <span className="tl-period">
                  <Editable path={["education", i, "period"]} maxLength={30} />
                </span>
              </div>
              <p className="tl-summary">
                <Editable path={["education", i, "summary"]} multiline maxLength={600} />
              </p>
              {editMode && (
                <button
                  className="icon-btn danger tl-del"
                  onClick={() => setIn(["education"], removeAt(edu, i))}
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
            setIn(["education"], [
              ...edu,
              { id: uid(), degree: "New degree", school: "School name", period: "20XX — 20XX", summary: "What did you study? What did you achieve?" },
            ])
          }
        >
          <Plus size={14} /> Add education
        </button>
      )}
    </div>
  );
}