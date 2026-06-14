import React, { useState } from 'react';
import { X, Globe, Sun, Moon, User, CreditCard, ShieldCheck } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose, settings, updateSettings, t }) {
  const [activeTab, setActiveTab] = useState('general'); // general, master, premium, legal
  const [masterName, setMasterName] = useState(settings.masterProfile?.name || '');
  const [masterEmail, setMasterEmail] = useState(settings.masterProfile?.email || '');
  const [masterPhone, setMasterPhone] = useState(settings.masterProfile?.phone || '');
  const [masterLinkedin, setMasterLinkedin] = useState(settings.masterProfile?.linkedin || '');

  if (!isOpen) return null;

  const handleSaveMaster = (e) => {
    e.preventDefault();
    updateSettings({
      masterProfile: {
        name: masterName,
        email: masterEmail,
        phone: masterPhone,
        linkedin: masterLinkedin
      }
    });
    alert(t.shareSuccess || "Guardado con éxito");
  };

  const handleLanguageChange = (lang) => {
    updateSettings({ language: lang });
  };

  const handleThemeChange = (theme) => {
    updateSettings({ theme });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{t.settingsTitle}</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="settings-sidebar-layout">
          <div className="settings-nav">
            <button 
              className={`settings-nav-item ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <Globe size={16} />
              <span>General</span>
            </button>
            <button 
              className={`settings-nav-item ${activeTab === 'master' ? 'active' : ''}`}
              onClick={() => setActiveTab('master')}
            >
              <User size={16} />
              <span>{t.navHome} Master</span>
            </button>
            <button 
              className={`settings-nav-item ${activeTab === 'premium' ? 'active' : ''}`}
              onClick={() => setActiveTab('premium')}
            >
              <CreditCard size={16} />
              <span>Premium</span>
            </button>
            <button 
              className={`settings-nav-item ${activeTab === 'legal' ? 'active' : ''}`}
              onClick={() => setActiveTab('legal')}
            >
              <ShieldCheck size={16} />
              <span>Privacidad</span>
            </button>
          </div>

          <div className="settings-body">
            {activeTab === 'general' && (
              <div className="settings-section">
                <h3>Opciones Generales</h3>
                
                <div className="setting-control-group">
                  <label className="form-label">{t.langLabel}</label>
                  <div className="theme-toggle-buttons">
                    <button 
                      className={`toggle-btn ${settings.language === 'es' ? 'active' : ''}`}
                      onClick={() => handleLanguageChange('es')}
                    >
                      Español
                    </button>
                    <button 
                      className={`toggle-btn ${settings.language === 'en' ? 'active' : ''}`}
                      onClick={() => handleLanguageChange('en')}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="setting-control-group">
                  <label className="form-label">{t.themeLabel}</label>
                  <div className="theme-toggle-buttons">
                    <button 
                      className={`toggle-btn ${settings.theme === 'light' ? 'active' : ''}`}
                      onClick={() => handleThemeChange('light')}
                    >
                      <Sun size={16} />
                      {t.themeLight}
                    </button>
                    <button 
                      className={`toggle-btn ${settings.theme === 'dark' ? 'active' : ''}`}
                      onClick={() => handleThemeChange('dark')}
                    >
                      <Moon size={16} />
                      {t.themeDark}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'master' && (
              <form onSubmit={handleSaveMaster} className="settings-section">
                <h3>{t.masterProfileTitle}</h3>
                <p className="setting-desc">{t.masterProfileDesc}</p>
                
                <div className="form-group">
                  <label className="form-label">{t.nameLabel}</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={masterName} 
                    onChange={(e) => setMasterName(e.target.value)} 
                    placeholder="ej. Juan Pérez"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.emailLabel}</label>
                  <input 
                    type="email" 
                    className="form-control"
                    value={masterEmail} 
                    onChange={(e) => setMasterEmail(e.target.value)} 
                    placeholder="ej. juan.perez@email.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.phoneLabel}</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={masterPhone} 
                    onChange={(e) => setMasterPhone(e.target.value)} 
                    placeholder="ej. +34 600 000 000"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.linkedinLabel}</label>
                  <input 
                    type="text" 
                    className="form-control"
                    value={masterLinkedin} 
                    onChange={(e) => setMasterLinkedin(e.target.value)} 
                    placeholder="ej. linkedin.com/in/juanperez"
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-sm w-full">
                  {t.saveBtn}
                </button>
              </form>
            )}

            {activeTab === 'premium' && (
              <div className="settings-section text-center premium-panel">
                <div className="premium-icon-box">
                  <CreditCard size={32} className="text-indigo-500 animate-pulse" />
                </div>
                <h3>{t.premiumTitle}</h3>
                <p className="setting-desc">{t.premiumDesc}</p>
                
                <ul className="premium-features-list">
                  <li>✨ 10+ Plantillas de diseño exclusivas</li>
                  <li>🤖 Corrección de viñetas con Inteligencia Artificial</li>
                  <li>🚀 Exportación directa ultra-rápida y almacenamiento cloud</li>
                  <li>🔍 Escaneo de legibilidad ATS avanzado</li>
                </ul>

                <button className="btn btn-primary w-full" onClick={() => alert("Suscripción simulada correctamente. ¡Ahora tienes acceso a la experiencia completa!")}>
                  {t.premiumBtn}
                </button>
              </div>
            )}

            {activeTab === 'legal' && (
              <div className="settings-section">
                <h3>{t.legalTitle}</h3>
                <p className="setting-desc" style={{ lineHeight: '1.6', fontSize: '0.9rem' }}>
                  {t.legalDesc}
                </p>
                <div className="legal-badge-box">
                  <ShieldCheck size={18} className="text-emerald-500" />
                  <span>Conforme a la RGPD y Directrices ATS</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
