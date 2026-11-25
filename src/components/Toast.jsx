import Icon from "./Icon";

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" role="status">
      <span className="toast-check"><Icon name="check" size={15} /></span>
      {message}
    </div>
  );
}
