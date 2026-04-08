function Navbar() {
  return (
    <header style={{ background: "#0f172a", color: "#e2e8f0", padding: "14px 0" }}>
      <nav className="container" style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <strong>MY-APP</strong>
        <span>Home</span>
        <span>About</span>
        <span>Services</span>
        <span>Contact</span>
        <span>Courses</span>
      </nav>
    </header>
  );
}

export default Navbar;
