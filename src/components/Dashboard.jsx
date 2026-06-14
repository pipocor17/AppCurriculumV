import React, { useState, useEffect } from 'react';
import { Award, User, Briefcase, GraduationCap, Code, AlertCircle, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Dashboard({ userData, activeTab, setActiveTab, t, setEditorStep }) {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  // Calculate completeness percentage
  const calculateCompleteness = () => {
    let score = 0;
    if (userData.personalData.name) score += 10;
    if (userData.personalData.email) score += 10;
    if (userData.personalData.phone) score += 10;
    if (userData.personalData.linkedin) score += 10;
    if (userData.personalData.summary && userData.personalData.summary.trim().length > 10) score += 15;
    if (userData.experience && userData.experience.length > 0) score += 20;
    if (userData.education && userData.education.length > 0) score += 15;
    if (userData.skills && (userData.skills.hard?.length > 0 || userData.skills.soft?.length > 0)) score += 10;
    return score;
  };

  const completeness = calculateCompleteness();

  const handleNextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % t.dashboardTips.length);
  };

  const handlePrevTip = () => {
    setCurrentTipIndex((prev) => (prev - 1 + t.dashboardTips.length) % t.dashboardTips.length);
  };

  // Auto-rotate tips every 8 seconds
  useEffect(() => {
    const interval = setInterval(handleNextTip, 8000);
    return () => clearInterval(interval);
  }, [t.dashboardTips]);

  const handleEditShortcut = (stepIndex) => {
    setEditorStep(stepIndex);
    setActiveTab('editor');
  };

  return (
    <div className="dashboard-view">
      {/* Portada de bienvenida */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h1>{userData.personalData.name ? t.welcomeUser.replace('{{name}}', userData.personalData.name.split(' ')[0]) : t.welcomeGuest}</h1>
          <p className="welcome-subtitle">Acelera tu búsqueda laboral con un currículum diseñado para destacar ante humanos y algoritmos.</p>
        </div>
        <div className="welcome-illustration">📝</div>
      </div>

      <div className="grid-cols-2">
        {/* Gráfico de Progreso */}
        <div className="card progress-card">
          <h2 className="section-card-title">{t.profileCompleteness}</h2>
          
          <div className="completeness-visualization">
            <div className="progress-ring-wrapper">
              <svg className="progress-ring" width="160" height="160">
                <circle
                  className="progress-ring-circle-bg"
                  strokeWidth="12"
                  fill="transparent"
                  r="68"
                  cx="80"
                  cy="80"
                />
                <circle
                  className="progress-ring-circle"
                  strokeWidth="12"
                  fill="transparent"
                  r="68"
                  cx="80"
                  cy="80"
                  style={{
                    strokeDasharray: `${2 * Math.PI * 68}`,
                    strokeDashoffset: `${2 * Math.PI * 68 * (1 - completeness / 100)}`
                  }}
                />
              </svg>
              <div className="progress-ring-text">
                <span className="percentage-number">{completeness}%</span>
                <span className="percentage-label">Listo</span>
              </div>
            </div>
            
            <div className="progress-details">
              <p className="completeness-message">
                {t.completenessText.replace('{{percentage}}', completeness)}
              </p>
              <div className="completeness-badge-row">
                {completeness === 100 ? (
                  <span className="badge badge-success">
                    <CheckCircle2 size={12} /> CV Completo
                  </span>
                ) : (
                  <span className="badge badge-primary">
                    <Award size={12} /> {t.completenessTip}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sección de Consejos y Tips ATS */}
        <div className="card tips-card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h2 className="section-card-title">{t.dashboardTipsTitle}</h2>
            <div className="tips-navigation-btns">
              <button className="icon-btn-sm" onClick={handlePrevTip}>
                <ChevronLeft size={16} />
              </button>
              <button className="icon-btn-sm" onClick={handleNextTip}>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="tip-content-box">
            <div className="tip-icon-decor">💡</div>
            <div className="tip-slider-view">
              <p className="tip-text-bubble">
                "{t.dashboardTips[currentTipIndex]}"
              </p>
              <div className="tip-indicator-dots">
                {t.dashboardTips.map((_, i) => (
                  <span 
                    key={i} 
                    className={`tip-dot ${i === currentTipIndex ? 'active' : ''}`}
                    onClick={() => setCurrentTipIndex(i)}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resumen Rápido e Historial */}
      <div className="card quick-summary-card" style={{ marginTop: '24px' }}>
        <h2 className="section-card-title">{t.quickSummary}</h2>
        
        <div className="summary-sections-grid">
          {/* Contacto */}
          <div className="summary-section-row">
            <div className="summary-section-info">
              <div className="summary-icon-wrapper contact-color">
                <User size={18} />
              </div>
              <div>
                <h4>{t.summaryContact}</h4>
                <p className="summary-meta">
                  {userData.personalData.name ? (
                    `${userData.personalData.name} • ${userData.personalData.email || ''}`
                  ) : (
                    <span className="text-warning">{t.sectionEmpty}</span>
                  )}
                </p>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => handleEditShortcut(0)}>
              {t.editShortcut}
            </button>
          </div>

          {/* Perfil */}
          <div className="summary-section-row">
            <div className="summary-section-info">
              <div className="summary-icon-wrapper profile-color">
                <Award size={18} />
              </div>
              <div>
                <h4>{t.summaryProfile}</h4>
                <p className="summary-meta">
                  {userData.personalData.summary ? (
                    userData.personalData.summary.substring(0, 75) + (userData.personalData.summary.length > 75 ? '...' : '')
                  ) : (
                    <span className="text-warning">{t.sectionEmpty}</span>
                  )}
                </p>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => handleEditShortcut(1)}>
              {t.editShortcut}
            </button>
          </div>

          {/* Experiencia */}
          <div className="summary-section-row">
            <div className="summary-section-info">
              <div className="summary-icon-wrapper exp-color">
                <Briefcase size={18} />
              </div>
              <div>
                <h4>{t.summaryExp}</h4>
                <p className="summary-meta">
                  {userData.experience && userData.experience.length > 0 ? (
                    `${userData.experience.length} puesto(s) registrado(s)`
                  ) : (
                    <span className="text-warning">{t.sectionEmpty}</span>
                  )}
                </p>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => handleEditShortcut(2)}>
              {t.editShortcut}
            </button>
          </div>

          {/* Educación */}
          <div className="summary-section-row">
            <div className="summary-section-info">
              <div className="summary-icon-wrapper edu-color">
                <GraduationCap size={18} />
              </div>
              <div>
                <h4>{t.summaryEdu}</h4>
                <p className="summary-meta">
                  {userData.education && userData.education.length > 0 ? (
                    `${userData.education.length} titulación(es) registrada(s)`
                  ) : (
                    <span className="text-warning">{t.sectionEmpty}</span>
                  )}
                </p>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => handleEditShortcut(3)}>
              {t.editShortcut}
            </button>
          </div>

          {/* Habilidades */}
          <div className="summary-section-row">
            <div className="summary-section-info">
              <div className="summary-icon-wrapper skills-color">
                <Code size={18} />
              </div>
              <div>
                <h4>{t.summarySkills}</h4>
                <p className="summary-meta">
                  {(userData.skills?.hard?.length > 0 || userData.skills?.soft?.length > 0) ? (
                    `${userData.skills.hard?.length || 0} técnicas, ${userData.skills.soft?.length || 0} blandas`
                  ) : (
                    <span className="text-warning">{t.sectionEmpty}</span>
                  )}
                </p>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => handleEditShortcut(4)}>
              {t.editShortcut}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
