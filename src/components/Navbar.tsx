import { Link } from "react-router-dom";

const Navbar = () => (
  <nav>
    <div>Telegram Delete Advanced</div>
    <div>
      <Link to="/">Home</Link>
      <Link to="/guide">Guide</Link>
    </div>
  </nav>
);

export default Navbar;