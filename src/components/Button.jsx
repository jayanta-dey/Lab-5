// components/Button.jsx
// Reusable button — variant, size, onClick, disabled, type props

const Button = ({
  children,
  variant = 'primary',
  size = '',
  onClick,
  disabled = false,
  type = 'button',
  className = '',
}) => {
  const sizeClass = size ? `btn-${size}` : ''

  return (
    <button
      type={type}
      className={`btn btn-${variant} ${sizeClass} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
