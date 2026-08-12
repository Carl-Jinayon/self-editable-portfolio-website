import { useRef, useState } from "react";

export default function SortableList({ items, onMove, enabled, renderItem, className = "" }) {
  const fromRef = useRef(null);
  const [dropIndex, setDropIndex] = useState(null);
  const [dragging, setDragging] = useState(null);

  const computeIndex = (clientY, container) => {
    const midpoints = [...container.children]
      .map((c) => c.getBoundingClientRect())
      .sort((a, b) => a.top + a.height / 2 - (b.top + b.height / 2));
    let idx = midpoints.length;
    for (let i = 0; i < midpoints.length; i++) {
      if (clientY < midpoints[i].top + midpoints[i].height / 2) {
        idx = i;
        break;
      }
    }
    return idx;
  };

  if (!enabled) {
    return (
      <div className={className}>
        {items.map((item, i) => (
          <div key={item.id}>{renderItem(item, i)}</div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={className}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        setDropIndex(computeIndex(e.clientY, e.currentTarget));
      }}
      onDrop={(e) => {
        e.preventDefault();
        const to = computeIndex(e.clientY, e.currentTarget);
        onMove(fromRef.current, to);
        setDropIndex(null);
        setDragging(null);
      }}
      onDragLeave={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        setDropIndex(null);
      }}
    >
      {items.map((item, i) => (
        <div
          key={item.id}
          draggable
          onDragStart={(e) => {
            fromRef.current = i;
            setDragging(i);
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", String(i));
          }}
          onDragEnd={() => {
            setDragging(null);
            setDropIndex(null);
          }}
          className={`sortable-item ${dragging === i ? "sort-dragging" : ""} ${
            dropIndex === i ? "drop-before" : ""
          } ${dropIndex === i + 1 ? "drop-after" : ""}`}
        >
          {renderItem(item, i)}
        </div>
      ))}
    </div>
  );
}