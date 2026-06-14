import React from 'react';
import { Home, LayoutGrid, Edit3, Download } from 'lucide-react';

export default function BottomNav({ activeTab, setActiveTab, t }) {
  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'templates', label: t.navTemplates, icon: LayoutGrid },
    { id: 'editor', label: t.navEditor, icon: Edit3 },
    { id: 'download', label: t.navDownload, icon: Download }
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
            aria-label={item.label}
          >
            <div className="nav-icon-wrapper">
              <IconComponent size={20} className="nav-icon" />
              {isActive && <span className="active-dot"></span>}
            </div>
            <span className="nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
