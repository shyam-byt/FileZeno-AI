
import { NavLink } from "react-router-dom";

type Language = "en" | "hi";

type SidebarProps = {
  language: Language;
};

function Sidebar({ language }: SidebarProps) {
  const isHindi = language === "hi";

  const navigationItems = [
    {
      path: "/home",
      label: isHindi ? "होम" : "Home",
      icon: "⌂",
    },
    {
      path: "/documents",
      label: isHindi ? "मेरे दस्तावेज़" : "My Documents",
      icon: "▤",
    },
    {
      path: "/assistant",
      label: isHindi ? "AI सहायक" : "AI Assistant",
      icon: "✦",
    },
    {
      path: "/search",
      label: isHindi ? "स्मार्ट खोज" : "Smart Search",
      icon: "⌕",
    },
    {
      path: "/subscription",
      label: isHindi ? "सब्सक्रिप्शन" : "Subscription",
      icon: "♛",
    },
    {
      path: "/support",
      label: isHindi ? "सहायता और समर्थन" : "Help & Support",
      icon: "💬",
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">D</div>

        <div>
          <h2>FileZeno</h2>
          <span>AI Workspace</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-section-title">
          {isHindi ? "कार्यस्थान" : "WORKSPACE"}
        </p>

        <nav className="sidebar-nav">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
        >
          <span className="nav-icon">⚙</span>
          <span>{isHindi ? "सेटिंग्स" : "Settings"}</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
