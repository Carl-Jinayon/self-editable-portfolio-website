import { useStore } from "../context";
import { SECTION_META } from "../sections";
import Editable from "./Editable";
import { Check, Pencil, Sparkle } from "../icons";

export default function Header() {
  const { data, editMode, toggleEdit } = useStore();
  const sections = data.sections.filter((s) => !data.hiddenSections.includes(s) && s !== "hero");

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <a className="logo" href="#hero">
          <span className="logo-mark">
            <Sparkle />
          </span>
          <Editable path={["hero", "name"]} maxLength={24} />
        </a>
        <nav className="nav">
          {sections.map((key) => {
            const meta = SECTION_META.find((m) => m.key === key);
            if (!meta) return null;
            return (
              <a key={key} className="nav-link" href={`#${key}`}>
                {meta.label}
              </a>
            );
          })}
        </nav>
        <button className={`btn edit-toggle ${editMode ? "is-on" : ""}`} onClick={toggleEdit}>
          {editMode ? (
            <>
              <Check size={15} /> Done
            </>
          ) : (
            <>
              <Pencil size={15} /> Edit
            </>
          )}
        </button>
      </div>
    </header>
  );
}