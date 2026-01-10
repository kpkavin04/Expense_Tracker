import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
    onClose();
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay - closes sidebar when clicked */}
      <div
        className={`mobile-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "mobile-visible" : "mobile-hidden"}`}>
        <h1>ExpenseTracker</h1>
        <nav>
          <a href="/transactions" className="active" onClick={handleLinkClick}>
            Transactions
          </a>
          <button onClick={handleLogout}>Logout</button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
