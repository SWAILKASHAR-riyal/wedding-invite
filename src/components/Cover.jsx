"use client";
import LeafTexture from "./LeafTexture";
import Badge from "./Badge";

// The green double door. Tap it and both halves slide apart.
// Each half contains the full-size texture + a full badge, so when the
// doors split the badge splits in two with them (like the original).
export default function Cover({ phase, onOpen, texture }) {
  const opening = phase !== "closed";
  const gone = phase === "curtains" || phase === "open";

  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <div
      className={`cover ${opening ? "is-opening" : ""} ${gone ? "is-gone" : ""}`}
      role="button"
      tabIndex={gone ? -1 : 0}
      aria-label="Tap to open the invitation"
      onClick={onOpen}
      onKeyDown={onKey}
    >
      {["l", "r"].map((side) => (
        <div key={side} className={`door door--${side}`}>
          <div className="door__inner">
            <LeafTexture image={texture} />
            <Badge />
          </div>
        </div>
      ))}
    </div>
  );
}
