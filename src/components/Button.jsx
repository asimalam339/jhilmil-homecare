function Button({ children, ...props }) {
  return (
    <button
      {...props}
      style={{
        backgroundColor: "#007bff",
        color: "#fff",
        padding: "8px 14px",
        borderRadius: "5px",
        border: "none",
        cursor: "pointer",
        marginTop: "8px"
      }}
    >
      {children}
    </button>
  );
}

export default Button;
