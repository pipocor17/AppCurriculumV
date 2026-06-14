import React from 'react';
import './CVRenderer.css';

export default function CVRenderer({ userData, selectedTemplate, isPrintMode = false }) {
  const { personalData, experience, education, skills, customization } = userData;

  // Set inline CSS custom properties for styling adjustments
  const styleVariables = {
    '--cv-primary': customization.themeColor || '#4f46e5',
    '--cv-font': getFontFamilyStack(customization.fontFamily),
    '--cv-size-title': `${customization.fontSizeTitle || 28}px`,
    '--cv-size-section': `${customization.fontSizeSection || 18}px`,
    '--cv-size-body': `${customization.fontSizeBody || 11}px`,
    '--cv-margin': `${customization.margin || 24}px`,
  };

  // Helper to map UI fonts to real CSS stacks
  function getFontFamilyStack(fontName) {
    switch (fontName) {
      case 'Inter': return "'Inter', sans-serif";
      case 'Roboto': return "'Roboto', sans-serif";
      case 'Lora': return "'Lora', Georgia, serif";
      case 'Georgia': return "Georgia, serif";
      case 'Outfit': return "'Outfit', sans-serif";
      case 'Arial':
      default:
        return "Arial, Helvetica, sans-serif";
    }
  }

  // Check if a template supports/requires a photo
  const supportsPhoto = ['modern', 'hybrid', 'creative', 'europass', 'tech'].includes(selectedTemplate);
  const showPhoto = supportsPhoto && personalData.avatar;

  // Helper to parse description bullets
  const renderBullets = (description) => {
    if (!description) return null;
    const bullets = description.split('\n').filter(b => b.trim() !== '');
    if (bullets.length === 0) return null;

    return (
      <ul className="cv-bullets-list">
        {bullets.map((bullet, idx) => {
          // Clean leading dash/bullet character if user wrote it
          const cleanText = bullet.replace(/^[-•\*\s]+/, '');
          return <li key={idx}>{cleanText}</li>;
        })}
      </ul>
    );
  };

  // Core Sections renderers
  const renderSummarySection = (title = "Perfil Profesional") => {
    if (!personalData.summary) return null;
    return (
      <div className="cv-section">
        <h2 className="cv-section-title">{title}</h2>
        <p style={{ whiteSpace: 'pre-line' }}>{personalData.summary}</p>
      </div>
    );
  };

  const renderExperienceSection = (title = "Experiencia Laboral") => {
    if (!experience || experience.length === 0) return null;
    return (
      <div className="cv-section">
        <h2 className="cv-section-title">{title}</h2>
        {experience.map((exp) => (
          <div key={exp.id} className="cv-exp-item" style={{ marginBottom: '12px' }}>
            <div className="cv-item-title-row">
              <span className="cv-role">{exp.role}</span>
              <span className="cv-dates">{exp.dates}</span>
            </div>
            <div className="cv-item-subtitle-row">
              <span className="cv-company">{exp.company}</span>
            </div>
            {renderBullets(exp.description)}
          </div>
        ))}
      </div>
    );
  };

  const renderEducationSection = (title = "Educación") => {
    if (!education || education.length === 0) return null;
    return (
      <div className="cv-section">
        <h2 className="cv-section-title">{title}</h2>
        {education.map((edu) => (
          <div key={edu.id} className="cv-edu-item" style={{ marginBottom: '8px' }}>
            <div className="cv-item-title-row">
              <span className="cv-degree">{edu.degree}</span>
              <span className="cv-dates">{edu.dates}</span>
            </div>
            <div className="cv-item-subtitle-row">
              <span className="cv-institution">{edu.institution}</span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderSkillsSection = (title = "Habilidades") => {
    const hasHard = skills.hard && skills.hard.length > 0;
    const hasSoft = skills.soft && skills.soft.length > 0;
    if (!hasHard && !hasSoft) return null;

    return (
      <div className="cv-section">
        <h2 className="cv-section-title">{title}</h2>
        {hasHard && (
          <div style={{ marginBottom: '8px' }}>
            <h4 style={{ fontSize: '1em', fontWeight: 'bold', marginBottom: '4px' }}>Técnicas / Hard Skills:</h4>
            <div className="cv-skills-badges">
              {skills.hard.map((s, idx) => (
                <span key={idx} className="cv-skill-badge">{s}</span>
              ))}
            </div>
          </div>
        )}
        {hasSoft && (
          <div>
            <h4 style={{ fontSize: '1em', fontWeight: 'bold', marginBottom: '4px' }}>Blandas / Soft Skills:</h4>
            <div className="cv-skills-badges">
              {skills.soft.map((s, idx) => (
                <span key={idx} className="cv-skill-badge">{s}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // 1. MINIMALIST TEMPLATE
  const renderMinimalist = () => (
    <div className="cv-minimalist">
      <div className="cv-header">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">{personalData.title || "Título Profesional"}</p>
        <div className="cv-contact-inline">
          {personalData.phone && <span>📞 {personalData.phone}</span>}
          {personalData.email && <span>✉️ {personalData.email}</span>}
          {personalData.linkedin && <span>🔗 {personalData.linkedin}</span>}
          {personalData.website && <span>🌐 {personalData.website}</span>}
        </div>
      </div>
      
      {renderSummarySection()}
      {renderExperienceSection()}
      {renderEducationSection()}
      {renderSkillsSection()}
    </div>
  );

  // 2. MODERN TEMPLATE
  const renderModern = () => (
    <div className="cv-modern">
      <div className="cv-header">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">{personalData.title || "Título Profesional"}</p>
      </div>

      <div className="cv-contact-bar">
        {personalData.phone && <span>📞 {personalData.phone}</span>}
        {personalData.email && <span>✉️ {personalData.email}</span>}
        {personalData.linkedin && <span>🔗 {personalData.linkedin}</span>}
        {personalData.website && <span>🌐 {personalData.website}</span>}
      </div>

      <div className="cv-body-grid">
        <div className="cv-main-col">
          {renderSummarySection()}
          {renderExperienceSection()}
          {renderEducationSection()}
        </div>
        <div className="cv-sidebar">
          {showPhoto && (
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <img src={personalData.avatar} alt="Profile" style={{ width: '100%', maxWidth: '140px', height: '140px', borderRadius: '8px', objectFit: 'cover', border: '2px solid var(--cv-primary)' }} />
            </div>
          )}
          {renderSkillsSection("Competencias")}
        </div>
      </div>
    </div>
  );

  // 3. CLASSIC TEMPLATE
  const renderClassic = () => (
    <div className="cv-classic">
      <div className="cv-header">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">{personalData.title || "Título Profesional"}</p>
        <div className="cv-contact-inline">
          {personalData.phone && <span>{personalData.phone}</span>}
          {personalData.email && <span>• {personalData.email}</span>}
          {personalData.linkedin && <span>• {personalData.linkedin}</span>}
          {personalData.website && <span>• {personalData.website}</span>}
        </div>
      </div>

      {renderSummarySection("Resumen Profesional")}
      {renderExperienceSection("Trayectoria Profesional")}
      {renderEducationSection("Formación Académica")}
      {renderSkillsSection("Conocimientos y Competencias")}
    </div>
  );

  // 4. FUNCTIONAL TEMPLATE
  const renderFunctional = () => (
    <div className="cv-functional">
      <div className="cv-header">
        <div>
          <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
          <p className="cv-title">{personalData.title || "Título Profesional"}</p>
        </div>
        <div className="cv-contact-block">
          {personalData.phone && <div>📞 {personalData.phone}</div>}
          {personalData.email && <div>✉️ {personalData.email}</div>}
          {personalData.linkedin && <div>🔗 {personalData.linkedin}</div>}
          {personalData.website && <div>🌐 {personalData.website}</div>}
        </div>
      </div>

      {renderSummarySection("Objetivo Profesional")}

      {/* Highlights skills box */}
      <div className="skills-highlight-box">
        <h3 style={{ fontWeight: 'bold', color: 'var(--cv-primary)', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '10px' }}>Resumen de Aptitudes</h3>
        <div className="skills-highlight-grid">
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.95em' }}>Habilidades Clave (Hard):</h4>
            <ul style={{ paddingLeft: '14px', listStyleType: 'circle' }}>
              {skills.hard?.map((s, i) => <li key={i} style={{ marginBottom: '2px' }}>{s}</li>)}
            </ul>
          </div>
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.95em' }}>Competencias Blandas (Soft):</h4>
            <ul style={{ paddingLeft: '14px', listStyleType: 'circle' }}>
              {skills.soft?.map((s, i) => <li key={i} style={{ marginBottom: '2px' }}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Experience is simplified functional history */}
      {experience && experience.length > 0 && (
        <div className="cv-section">
          <h2 className="cv-section-title">Historial de Trabajo</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="cv-exp-item" style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <strong>{exp.role}</strong> en {exp.company}
              </div>
              <span className="cv-dates">{exp.dates}</span>
            </div>
          ))}
        </div>
      )}

      {renderEducationSection()}
    </div>
  );

  // 5. HYBRID TEMPLATE
  const renderHybrid = () => (
    <div className="cv-hybrid">
      <div className="cv-sidebar">
        {showPhoto && (
          <div className="cv-avatar-container">
            <img src={personalData.avatar} alt="Avatar" className="cv-avatar" />
          </div>
        )}
        
        <div className="cv-sidebar-contact">
          <h4 style={{ borderBottom: '1.5px solid var(--cv-primary)', paddingBottom: '2px', fontWeight: 'bold' }}>Contacto</h4>
          {personalData.phone && <div>📞 {personalData.phone}</div>}
          {personalData.email && <div>✉️ {personalData.email}</div>}
          {personalData.linkedin && <div>🔗 {personalData.linkedin}</div>}
          {personalData.website && <div>🌐 {personalData.website}</div>}
        </div>

        {renderSkillsSection("Aptitudes")}
      </div>

      <div className="cv-main">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">{personalData.title || "Título Profesional"}</p>
        
        {renderSummarySection()}
        {renderExperienceSection()}
        {renderEducationSection()}
      </div>
    </div>
  );

  // 6. CREATIVE TEMPLATE
  const renderCreative = () => (
    <div className="cv-creative">
      <div className="cv-sidebar">
        {showPhoto && (
          <div style={{ textAlign: 'center', marginBottom: '10px' }}>
            <img src={personalData.avatar} alt="Avatar" className="cv-avatar" />
          </div>
        )}

        <div className="cv-sidebar-contact">
          <h3 style={{ color: 'white', fontWeight: '800', borderBottom: '1px solid #334155', paddingBottom: '4px', marginBottom: '8px' }}>Contacto</h3>
          {personalData.phone && <div>📞 {personalData.phone}</div>}
          {personalData.email && <div>✉️ {personalData.email}</div>}
          {personalData.linkedin && <div>🔗 {personalData.linkedin}</div>}
          {personalData.website && <div>🌐 {personalData.website}</div>}
        </div>

        {renderSkillsSection("Competencias")}
      </div>

      <div className="cv-main">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">{personalData.title || "Título Profesional"}</p>
        
        {renderSummarySection("Sobre Mí")}
        {renderExperienceSection("Experiencia")}
        {renderEducationSection("Formación")}
      </div>
    </div>
  );

  // 7. EUROPASS TEMPLATE
  const renderEuropass = () => (
    <div className="cv-europass">
      {/* Información Personal */}
      <div className="europass-row">
        <div className="europass-left">
          INFORMACIÓN PERSONAL
        </div>
        <div className="europass-right" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {showPhoto && <img src={personalData.avatar} alt="Avatar" className="cv-avatar" />}
          <div>
            <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
            <p className="cv-title" style={{ color: 'var(--cv-primary)', fontWeight: 'bold' }}>{personalData.title || "Título Profesional"}</p>
            <div style={{ fontSize: '0.9em', marginTop: '6px', color: '#475569' }}>
              {personalData.phone && <div>📞 {personalData.phone}</div>}
              {personalData.email && <div>✉️ {personalData.email}</div>}
              {personalData.linkedin && <div>🔗 {personalData.linkedin}</div>}
              {personalData.website && <div>🌐 {personalData.website}</div>}
            </div>
          </div>
        </div>
      </div>

      {/* Perfil */}
      {personalData.summary && (
        <div className="europass-row">
          <div className="europass-left">SOBRE MÍ</div>
          <div className="europass-right">
            <p style={{ whiteSpace: 'pre-line' }}>{personalData.summary}</p>
          </div>
        </div>
      )}

      {/* Experiencia */}
      {experience && experience.length > 0 && (
        <div className="europass-row">
          <div className="europass-left">EXPERIENCIA PROFESIONAL</div>
          <div className="europass-right">
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '12px' }}>
                <div className="cv-item-title-row">
                  <span style={{ fontWeight: 'bold', fontSize: '1.05em' }}>{exp.role}</span>
                  <span className="cv-dates">{exp.dates}</span>
                </div>
                <div style={{ color: 'var(--cv-primary)', fontWeight: '600', marginBottom: '4px' }}>{exp.company}</div>
                {renderBullets(exp.description)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Educación */}
      {education && education.length > 0 && (
        <div className="europass-row">
          <div className="europass-left">EDUCACIÓN Y FORMACIÓN</div>
          <div className="europass-right">
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '8px' }}>
                <div className="cv-item-title-row">
                  <span style={{ fontWeight: 'bold' }}>{edu.degree}</span>
                  <span className="cv-dates">{edu.dates}</span>
                </div>
                <div style={{ color: '#475569', marginBottom: '2px' }}>{edu.institution}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Habilidades */}
      {(skills.hard?.length > 0 || skills.soft?.length > 0) && (
        <div className="europass-row">
          <div className="europass-left">COMPETENCIAS PERSONALES</div>
          <div className="europass-right">
            {skills.hard?.length > 0 && (
              <div style={{ marginBottom: '8px' }}>
                <strong>Competencias Profesionales:</strong>
                <div className="cv-skills-badges" style={{ marginTop: '4px' }}>
                  {skills.hard.map((s, i) => <span key={i} className="cv-skill-badge">{s}</span>)}
                </div>
              </div>
            )}
            {skills.soft?.length > 0 && (
              <div>
                <strong>Competencias Sociales/Interpersonales:</strong>
                <div className="cv-skills-badges" style={{ marginTop: '4px' }}>
                  {skills.soft.map((s, i) => <span key={i} className="cv-skill-badge">{s}</span>)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  // 8. TECH/IT TEMPLATE
  const renderTech = () => (
    <div className="cv-tech">
      <div className="cv-header">
        <h1 className="cv-name" style={{ letterSpacing: '-1px' }}>{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title">&lt; {personalData.title || "Título Profesional"} /&gt;</p>
        <div className="cv-contact-inline">
          {personalData.phone && <span>[ 📞 {personalData.phone} ]</span>}
          {personalData.email && <span>[ ✉️ {personalData.email} ]</span>}
          {personalData.linkedin && <span>[ 🔗 {personalData.linkedin} ]</span>}
          {personalData.website && <span>[ 🌐 {personalData.website} ]</span>}
        </div>
      </div>

      {renderSummarySection("// Perfil Profesional")}

      {/* Tech Skills badges */}
      {(skills.hard?.length > 0 || skills.soft?.length > 0) && (
        <div className="cv-section">
          <h2 className="cv-section-title">// Stack Tecnológico & Skills</h2>
          {skills.hard?.length > 0 && (
            <div style={{ marginBottom: '8px' }}>
              <div className="cv-skills-badges">
                {skills.hard.map((s, idx) => (
                  <span key={idx} className="cv-skill-badge">{s}</span>
                ))}
              </div>
            </div>
          )}
          {skills.soft?.length > 0 && (
            <div style={{ marginTop: '6px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '0.9em', display: 'block', marginBottom: '4px' }}>Soft Skills:</span>
              <div className="cv-skills-badges">
                {skills.soft.map((s, idx) => (
                  <span key={idx} className="cv-skill-badge" style={{ backgroundColor: '#f8fafc', color: '#475569' }}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tech experience */}
      {experience && experience.length > 0 && (
        <div className="cv-section">
          <h2 className="cv-section-title">// Experiencia Laboral</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="tech-exp-item">
              <div className="cv-item-title-row">
                <span style={{ fontWeight: 'bold', fontSize: '1.05em' }}>{exp.role}</span>
                <span style={{ fontFamily: 'monospace', fontSize: '0.9em' }}>{exp.dates}</span>
              </div>
              <div style={{ color: 'var(--cv-primary)', fontWeight: 'bold', marginBottom: '6px' }}>{exp.company}</div>
              {renderBullets(exp.description)}
            </div>
          ))}
        </div>
      )}

      {renderEducationSection("// Formación")}
    </div>
  );

  // 9. ACADEMIC TEMPLATE
  const renderAcademic = () => (
    <div className="cv-academic">
      <div className="cv-header">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <p className="cv-title" style={{ fontSize: '1.1em', fontWeight: '500' }}>{personalData.title || "Título Profesional"}</p>
        <div className="cv-contact-inline">
          {personalData.phone && <span>Tel: {personalData.phone}</span>}
          {personalData.email && <span>Email: {personalData.email}</span>}
          {personalData.linkedin && <span>LinkedIn: {personalData.linkedin}</span>}
          {personalData.website && <span>Sitio: {personalData.website}</span>}
        </div>
      </div>

      {renderSummarySection("I. Resumen de Investigación / Perfil")}
      
      {/* Academic template prioritizes education */}
      {renderEducationSection("II. Formación Académica")}
      {renderExperienceSection("III. Experiencia Profesional y Docente")}
      {renderSkillsSection("IV. Áreas de Especialización y Competencias")}
    </div>
  );

  // 10. HIGH IMPACT TEMPLATE (US STYLE)
  const renderHighImpact = () => (
    <div className="cv-highimpact">
      <div className="cv-header">
        <h1 className="cv-name">{personalData.name || "Nombre Completo"}</h1>
        <div className="cv-contact-inline">
          {personalData.email && <span>{personalData.email}</span>}
          {personalData.phone && <span>| {personalData.phone}</span>}
          {personalData.linkedin && <span>| {personalData.linkedin}</span>}
          {personalData.website && <span>| {personalData.website}</span>}
        </div>
        <p style={{ fontWeight: 'bold', marginTop: '4px', textTransform: 'uppercase', fontSize: '0.95em', letterSpacing: '0.5px' }}>
          {personalData.title}
        </p>
      </div>

      {renderSummarySection("Professional Summary")}
      {renderExperienceSection("Professional Experience")}
      {renderEducationSection("Education")}
      {renderSkillsSection("Technical Skills & Core Competencies")}
    </div>
  );

  // Selector de template
  const getTemplateContent = () => {
    switch (selectedTemplate) {
      case 'modern': return renderModern();
      case 'classic': return renderClassic();
      case 'functional': return renderFunctional();
      case 'hybrid': return renderHybrid();
      case 'creative': return renderCreative();
      case 'europass': return renderEuropass();
      case 'tech': return renderTech();
      case 'academic': return renderAcademic();
      case 'highimpact': return renderHighImpact();
      case 'minimalist':
      default:
        return renderMinimalist();
    }
  };

  return (
    <div 
      className={`cv-document-container cv-${selectedTemplate} ${isPrintMode ? 'cv-print-layout' : ''}`} 
      style={styleVariables}
    >
      {getTemplateContent()}
    </div>
  );
}
