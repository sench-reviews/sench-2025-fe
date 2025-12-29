import React from "react";
import { Link } from "react-router-dom";

interface SidebarProps {
  currentFilter: string;
}

function InboxMenu({ currentFilter }: SidebarProps) {
  const filters = [
    // Main filters
    { id: "assigned", label: "Assigned to You", icon: "👤", count: null },

    // Activity section
    { id: "reviews", label: "Reviews", icon: "⭐", count: null },
    { id: "calls", label: "Calls", icon: "📞", count: null },

    // Status section
    { id: "new-lead", label: "New lead", icon: "🆕", count: null },
    { id: "qualifying", label: "Qualifying", icon: "🔍", count: null },
    { id: "estimates-sent", label: "Estimates sent", icon: "📋", count: null },
    { id: "services", label: "Services", icon: "🔧", count: null },
    { id: "payments-sent", label: "Payments sent", icon: "💰", count: null },
    { id: "won", label: "Won", icon: "✅", count: null },
    { id: "unqualified", label: "Unqualified", icon: "❌", count: null },
    { id: "lost", label: "Lost", icon: "📉", count: null },
  ];
  return (
    <div className="sidebar">
      <h2>Inbox</h2>
      {filters.map((f) => (
        <Link
          key={f.id}
          to={`/inbox/${f.id}`}
          className={currentFilter === f.id ? "active" : ""}
        >
          <span>{f.label}</span>
          <span className="count">{f.count}</span>
        </Link>
      ))}
    </div>
  );
}

export default InboxMenu;
