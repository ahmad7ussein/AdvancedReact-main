import Panel from "../../ui/Panel.jsx";
import Link from "./Link.jsx";
import Route from "./Route.jsx";
import Router from "./Router.jsx";

export default function MiniRouterDemo() {
  return (
    <Panel
      title="1. Mini Router"
      requirements={[
        "History API with pushState",
        "Back/forward via popstate",
        "Routes: /, /about, /profile"
      ]}
    >
      <Router>
        <nav className="demo-row">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/profile">Profile</Link>
        </nav>
        <div className="card">
          <Route path="/">
            <p>Home page.</p>
          </Route>
          <Route path="/about">
            <p>About page.</p>
          </Route>
          <Route path="/profile">
            <p>Profile page.</p>
          </Route>
        </div>
      </Router>
    </Panel>
  );
}
