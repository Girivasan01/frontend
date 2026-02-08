import { useState, useCallback, useMemo } from "react";
import MenuList from "../components/kitchen/MenuList";
import MenuForm from "../components/kitchen/MenuForm";
import CategoryList from "../components/kitchen/CategoryList";
import KitchenOrderList from "../components/kitchen/KitchenOrderList";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/layout/Container";

const TABS = ["orders", "menu", "categories"];

// Extracted Components
const TabButtons = ({ activeTab, onTabChange }) => (
  <div className="flex gap-2">
    {TABS.map((tab) => (
      <button
        key={tab}
        onClick={() => onTabChange(tab)}
        aria-selected={activeTab === tab}
        className={`px-5 mt-10 py-2 rounded-lg font-semibold transition-all ${
          activeTab === tab
            ? "bg-[#0A1B4D] text-white shadow-md"
            : "bg-gray-100 text-[#0A1B4D] hover:bg-gray-200"
        }`}
      >
        {tab.charAt(0).toUpperCase() + tab.slice(1)}
      </button>
    ))}
  </div>
);

const Header = ({ title, children }) => (
  <div className="flex-shrink-0 px-8 py-6 border-b border-gray-200 bg-white">
    <h2 className="text-2xl font-bold text-[#0A1B4D] mb-6">{title}</h2>
    {children}
  </div>
);

const Modal = ({ isOpen, onClose, onBackdropClick, children }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onBackdropClick}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4 relative">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl transition-colors"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
};

const KitchenLayout = ({ header, children, modal }) => (
  <div className="fixed inset-0 flex flex-col bg-gray-50">
    {header}
    <div className="flex-1 overflow-y-auto px-8 py-6 bg-white">{children}</div>
    {modal}
  </div>
);

const StandardLayout = ({ header, children, modal }) => (
  <Container>
    {header}
    <div className="mt-6">{children}</div>
    {modal}
  </Container>
);

// Main Component
export default function Kitchen() {
  const [activeTab, setActiveTab] = useState("orders");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [menuRefreshKey, setMenuRefreshKey] = useState(0);
  const { user } = useAuth();

  const isKitchenStaff = user?.role === "kitchen";

  // Modal handlers
  const handleFormSubmit = useCallback(() => {
    setModalOpen(false);
    setEditingItem(null);
    setMenuRefreshKey((prev) => prev + 1);
  }, []);

  const handleFormCancel = useCallback(() => {
    setModalOpen(false);
    setEditingItem(null);
  }, []);

  const handleAddItem = useCallback(() => {
    setEditingItem(null);
    setModalOpen(true);
  }, []);

  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      handleFormCancel();
    }
  }, [handleFormCancel]);

  // Content rendering
  const content = useMemo(() => {
    switch (activeTab) {
      case "menu":
        return (
          <>
            <MenuList key={menuRefreshKey} />
            <button
              onClick={handleAddItem}
              className="mt-4 px-6 py-2 bg-[#0A1B4D] text-white rounded-lg hover:shadow-lg transition-all"
            >
              + Add Menu Item
            </button>
          </>
        );
      case "orders":
        return <KitchenOrderList />;
      case "categories":
        return <CategoryList />;
      default:
        return null;
    }
  }, [activeTab, menuRefreshKey, user?.role, handleAddItem]);

  const header = (
    <Header title="Kitchen / Restaurant Management">
      <TabButtons activeTab={activeTab} onTabChange={setActiveTab} />
    </Header>
  );

  const modal = (
    <Modal
      isOpen={modalOpen}
      onClose={handleFormCancel}
      onBackdropClick={handleBackdropClick}
    >
      <MenuForm
        item={editingItem}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
      />
    </Modal>
  );

  const Layout = isKitchenStaff ? KitchenLayout : StandardLayout;

  return (
    <Layout header={header} modal={modal}>
      {content}
    </Layout>
  );
}