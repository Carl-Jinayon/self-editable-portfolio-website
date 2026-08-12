import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { StoreContext } from "./context";
import { DEFAULT_DATA, moveItem } from "./data/defaults";
import { META_BY_KEY } from "./sections";
import Background from "./components/Background";
import Header from "./components/Header";
import EditBar from "./components/EditBar";
import SectionFrame from "./components/SectionFrame";

const STORAGE_KEY = "profile-website-data-v1";

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_DATA, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_DATA;
};

export default function App() {
  const [data, setData] = useState(load);
  const [editMode, setEditMode] = useState(false);
  const [secDrop, setSecDrop] = useState(null);
  const [draggingSec, setDraggingSec] = useState(null);
  const sectionsRef = useRef(null);
  const draggingKeyRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {}
    }, 250);
    return () => clearTimeout(t);
  }, [data]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable;
      if (!typing && (e.key === "e" || e.key === "E" || e.key === "Escape")) {
        setEditMode((v) => (e.key === "Escape" ? false : !v));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const els = sectionsRef.current ? [...sectionsRef.current.querySelectorAll(".reveal")] : [];
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("revealed");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => {
      if (!el.classList.contains("revealed")) io.observe(el);
    });
    return () => io.disconnect();
  }, [editMode, data.hiddenSections.join(",")]);

  const setIn = useCallback((path, value) => {
    setData((d) => {
      const c = JSON.parse(JSON.stringify(d));
      let node = c;
      for (let i = 0; i < path.length - 1; i++) node = node[path[i]];
      node[path[path.length - 1]] = value;
      return c;
    });
  }, []);

  const patch = useCallback((p) => setData((d) => ({ ...d, ...p })), []);
  const toggleEdit = useCallback(() => setEditMode((v) => !v), []);
  const reset = useCallback(() => setData(DEFAULT_DATA), []);

  const computeSecDrop = (e) => {
    const rects = [...e.currentTarget.children]
      .filter((c) => c.dataset.sec)
      .map((c) => c.getBoundingClientRect())
      .sort((a, b) => a.top + a.height / 2 - (b.top + b.height / 2));
    let idx = rects.length;
    for (let i = 0; i < rects.length; i++) {
      if (e.clientY < rects[i].top + rects[i].height / 2) {
        idx = i;
        break;
      }
    }
    return idx;
  };

  const handleSecStart = (e, key) => {
    if (!editMode) return;
    draggingKeyRef.current = key;
    setDraggingSec(key);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "section");
  };

  const handleSecEnd = () => {
    setDraggingSec(null);
    setSecDrop(null);
  };

  const handleSecOver = (e) => {
    if (!editMode) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setSecDrop(computeSecDrop(e));
  };

  const handleSecDrop = (e) => {
    if (!editMode) return;
    e.preventDefault();
    const to = computeSecDrop(e);
    const from = data.sections.indexOf(draggingKeyRef.current);
    if (from >= 0 && from !== to) patch({ sections: moveItem(data.sections, from, to) });
    handleSecEnd();
  };

  const store = { data, setIn, patch, editMode, setEditMode, toggleEdit, reset };

  return (
    <StoreContext.Provider value={store}>
      <Background />
      <Header />
      <main
        ref={sectionsRef}
        className="sections"
        onDragOver={handleSecOver}
        onDrop={handleSecDrop}
        onDragLeave={() => setSecDrop(null)}
      >
        {data.sections.map((key, i) => {
          const meta = META_BY_KEY[key];
          if (!meta) return null;
          return (
            <Fragment key={key}>
              {secDrop === i && <div className="sec-drop-line" />}
              <SectionFrame
                name={key}
                index={i}
                label={meta.label}
                dragging={draggingSec === key}
                onSecStart={handleSecStart}
                onSecEnd={handleSecEnd}
              >
                <meta.component />
              </SectionFrame>
            </Fragment>
          );
        })}
        {secDrop === data.sections.length && <div className="sec-drop-line" />}
      </main>
      <footer className="app-footer">
        <span className="footer-mark">◈</span> press <kbd>E</kbd> to edit · drag <GripGlyph /> to reorder
      </footer>
      <EditBar />
    </StoreContext.Provider>
  );
}

const GripGlyph = () => <span className="footer-grip">≡</span>;