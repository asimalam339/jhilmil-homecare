export default function Badge({ text }) {
  const cls = text === "Active" ? "badge badge-active"
    : text === "Inactive" ? "badge badge-inactive"
    : "badge";
  return <span className={cls}>{text}</span>;
}
