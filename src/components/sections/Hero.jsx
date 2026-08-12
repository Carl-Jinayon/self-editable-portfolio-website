import { useStore } from "../../context";
import Editable from "../Editable";
import { ArrowUpRight, MapPin } from "../../icons";

const initials = (name) =>
  String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

export default function Hero() {
  const { data, setIn, editMode } = useStore();
  const h = data.hero;

  const changeAvatar = () => {
    if (!editMode) return;
    const url = window.prompt("Avatar image URL:", h.avatar || "");
    if (url !== null) setIn(["hero", "avatar"], url.trim());
  };

  return (
    <div className="hero">
      <div className="hero-avatar" onClick={changeAvatar} title={editMode ? "Click to change avatar" : ""}>
        <div className="hero-avatar-inner">
          {h.avatar ? <img src={h.avatar} alt="avatar" /> : <span className="avatar-fallback">{initials(h.name)}</span>}
        </div>
        {editMode && <span className="avatar-hint">change</span>}
      </div>
      <div className="hero-body">
        <div className="hero-kicker">
          <span className="pulse-dot" />
          <Editable path={["hero", "available"]} maxLength={40} />
        </div>
        <h1 className="hero-name">
          <Editable path={["hero", "name"]} maxLength={42} />
        </h1>
        <div className="hero-title">
          <Editable path={["hero", "title"]} maxLength={80} />
        </div>
        <p className="hero-tagline">
          <Editable path={["hero", "tagline"]} multiline placeholder="One-liner about yourself..." maxLength={300} />
        </p>
        <div className="hero-meta">
          <span className="chip">
            <MapPin size={14} />
            <Editable path={["hero", "location"]} maxLength={60} />
          </span>
        </div>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#contact">
            Get in touch <ArrowUpRight size={16} />
          </a>
          <a className="btn btn-ghost" href="#projects">
            View projects
          </a>
        </div>
      </div>
    </div>
  );
}