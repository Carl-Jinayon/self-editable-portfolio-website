import { useEffect, useRef } from "react";
import { useStore } from "../context";

export default function Editable({ path, multiline = false, className = "", placeholder = "", maxLength }) {
  const { data, setIn, editMode } = useStore();
  const value = path.reduce((acc, k) => (acc ? acc[k] : acc), data) ?? "";
  const taRef = useRef(null);

  useEffect(() => {
    if (multiline && taRef.current) {
      taRef.current.style.height = "auto";
      taRef.current.style.height = taRef.current.scrollHeight + "px";
    }
  }, [value, multiline]);

  if (!editMode) {
    if (!value) {
      return <span className={`${className} placeholder-text`}>{placeholder}</span>;
    }
    if (multiline) {
      return (
        <span className={className}>
          {value.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </span>
      );
    }
    return <span className={className}>{value}</span>;
  }

  return multiline ? (
    <textarea
      ref={taRef}
      className={`editable editable-area ${className}`}
      value={value}
      placeholder={placeholder}
      maxLength={maxLength}
      onChange={(e) => setIn(path, e.target.value)}
    />
  ) : (
    <input
      className={`editable ${className}`}
      value={value}
      placeholder={placeholder}
      maxLength={maxLength}
      onChange={(e) => setIn(path, e.target.value)}
    />
  );
}