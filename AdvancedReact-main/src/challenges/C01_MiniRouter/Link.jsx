export default function Link({ to, children, ...rest }) {
  return (
    <a
      href={to}
      {...rest}
      onClick={event => {
        event.preventDefault();
        window.history.pushState({}, "", to);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }}
    >
      {children}
    </a>
  );
}
