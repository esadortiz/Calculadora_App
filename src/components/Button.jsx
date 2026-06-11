function Button({ label, image, iconClass, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {image ? (
        <img
          src={image}
          alt={label}
          className={`button-icon ${iconClass || ''}`}
        />
      ) : (
        label
      )}
    </button>
  );
}

export default Button;