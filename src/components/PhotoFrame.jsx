/* A photo frame, always filled with art-directed gradient glass art.
   No upload, no storage — the frames are designed to look complete
   on their own. Five distinct compositions (art-0 … art-4). */
export default function PhotoFrame({ index, label }) {
  return (
    <figure className={`photo-frame art-${index % 5}`}>
      <div className="photo-art" aria-hidden="true">
        <span className="art-orb art-orb-a" />
        <span className="art-orb art-orb-b" />
        <span className="art-orb art-orb-c" />
        <span className="art-sheen" />
        <span className="art-grain" />
      </div>
      {label ? <figcaption className="photo-year">{label}</figcaption> : null}
    </figure>
  );
}
