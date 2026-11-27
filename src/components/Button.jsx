export function Button({ children, href, variant = 'primary', className = '', disabled = false, target, rel, download, ...props }) {
  const classes = `button button--${variant} ${className}`.trim();
  if (disabled || !href) return <button type="button" className={classes} disabled {...props}>{children}</button>;
  return <a className={classes} href={href} target={target} rel={rel} download={download} {...props}>{children}</a>;
}
