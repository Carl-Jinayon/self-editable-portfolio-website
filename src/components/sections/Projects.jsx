import { useStore } from "../../context";
import { uid, moveItem, removeAt } from "../../data/defaults";
import Editable from "../Editable";
import SortableList from "../SortableList";
import { ArrowUpRight, Plus, Trash } from "../../icons";

function Tags({ list, edit, onChange }) {
  if (edit) {
    return (
      <input
        className="editable tech-input"
        value={list.join(", ")}
        onChange={(e) => onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
        placeholder="Tags, comma, separated"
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

export default function Projects() {
  const { data, editMode, setIn } = useStore();
  const projects = data.projects;

  return (
    <div className="project-wrap">
      <SortableList
        enabled={editMode}
        items={projects}
        onMove={(f, t) => setIn(["projects"], moveItem(projects, f, t))}
        className={`project-grid ${editMode ? "project-grid-edit" : ""}`}
        renderItem={(p, i) => (
          <article className="glass project-card">
            <div className="project-top">
              <span className="project-num">#{String(i + 1).padStart(2, "0")}</span>
              {p.link && !editMode && (
                <a className="project-link" href={p.link} target="_blank" rel="noreferrer" title="Open project">
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
            <h3 className="project-name">
              <Editable path={["projects", i, "name"]} maxLength={60} />
            </h3>
            <p className="project-desc">
              <Editable path={["projects", i, "description"]} multiline maxLength={500} />
            </p>
            <Tags
              list={p.tags}
              edit={editMode}
              onChange={(tags) => setIn(["projects", i, "tags"], tags)}
            />
            {editMode && (
              <div className="project-edit-row">
                <input
                  className="editable project-link-input"
                  value={p.link || ""}
                  onChange={(e) => setIn(["projects", i, "link"], e.target.value)}
                  placeholder="Project URL"
                />
                <button
                  className="icon-btn danger"
                  onClick={() => setIn(["projects"], removeAt(projects, i))}
                  title="Remove project"
                >
                  <Trash size={14} />
                </button>
              </div>
            )}
          </article>
        )}
      />
      {editMode && (
        <button
          className="btn-add block"
          onClick={() =>
            setIn(["projects"], [
              ...projects,
              { id: uid(), name: "New project", description: "Short description of what it does and why it's cool.", tags: [], link: "" },
            ])
          }
        >
          <Plus size={14} /> Add project
        </button>
      )}
    </div>
  );
}