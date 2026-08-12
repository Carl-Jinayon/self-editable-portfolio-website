import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import Editable from "../Editable";
import SortableList from "../SortableList";
import { Plus, Trash } from "../../icons";

export default function About() {
  const { data, editMode, setIn } = useStore();
  const stats = data.about.stats;

  return (
    <div className="about-grid">
      <div className="glass about-bio">
        <p className="bio-text">
          <Editable path={["about", "bio"]} multiline placeholder="Write a few paragraphs about yourself..." maxLength={2000} />
        </p>
      </div>
      <div className="about-stats">
        <SortableList
          enabled={editMode}
          items={stats}
          onMove={(f, t) => setIn(["about", "stats"], moveItem(stats, f, t))}
          className="stats-list"
          renderItem={(s, i) => (
            <div className="glass stat">
              <Editable path={["about", "stats", i, "value"]} className="stat-value" maxLength={8} />
              <Editable path={["about", "stats", i, "label"]} className="stat-label" maxLength={40} />
              {editMode && (
                <button
                  className="icon-btn danger stat-del"
                  onClick={() => setIn(["about", "stats"], removeAt(stats, i))}
                  title="Remove stat"
                >
                  <Trash size={14} />
                </button>
              )}
            </div>
          )}
        />
        {editMode && (
          <button
            className="btn-add"
            onClick={() => setIn(["about", "stats"], [...stats, { id: uid(), value: "10", label: "New stat" }])}
          >
            <Plus size={14} /> Add stat
          </button>
        )}
      </div>
    </div>
  );
}