export function Button({ children, size = "md", variant = "default", className = "", ...props }) {
  let baseClass = "inline-flex items-center justify-center rounded-md font-medium transition-colors";
  let sizeClass = size === "lg" ? "px-6 py-3 text-lg" : "px-4 py-2 text-base";
  let variantClass =
    variant === "outline"
      ? "border-2 border-current bg-transparent text-current hover:bg-muted hover:text-foreground"
      : "bg-primary text-primary-foreground hover:bg-primary/90";

  return (
    <button className={`${baseClass} ${sizeClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
