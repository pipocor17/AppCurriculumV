import React from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function Templates({ selectedTemplate, setSelectedTemplate, t }) {
  const templatesList = [
    {
      id: 'minimalist',
      name: t.tMinimalist,
      desc: t.tMinimalistDesc,
      atsScore: 100,
      visualClass: 'wv-minimalist'
    },
    {
      id: 'modern',
      name: t.tModern,
      desc: t.tModernDesc,
      atsScore: 90,
      visualClass: 'wv-modern'
    },
    {
      id: 'classic',
      name: t.tClassic,
      desc: t.tClassicDesc,
      atsScore: 95,
      visualClass: 'wv-classic'
    },
    {
      id: 'functional',
      name: t.tFunctional,
      desc: t.tFunctionalDesc,
      atsScore: 85,
      visualClass: 'wv-functional'
    },
    {
      id: 'hybrid',
      name: t.tHybrid,
      desc: t.tHybridDesc,
      atsScore: 88,
      visualClass: 'wv-hybrid'
    },
    {
      id: 'creative',
      name: t.tCreative,
      desc: t.tCreativeDesc,
      atsScore: 65,
      visualClass: 'wv-creative'
    },
    {
      id: 'europass',
      name: t.tEuropass,
      desc: t.tEuropassDesc,
      atsScore: 80,
      visualClass: 'wv-europass'
    },
    {
      id: 'tech',
      name: t.tTech,
      desc: t.tTechDesc,
      atsScore: 85,
      visualClass: 'wv-tech'
    },
    {
      id: 'academic',
      name: t.tAcademic,
      desc: t.tAcademicDesc,
      atsScore: 90,
      visualClass: 'wv-academic'
    },
    {
      id: 'highimpact',
      name: t.tHighImpact,
      desc: t.tHighImpactDesc,
      atsScore: 98,
      visualClass: 'wv-highimpact'
    }
  ];

  return (
    <div className="templates-view">
      <div className="templates-header text-center" style={{ marginBottom: '32px' }}>
        <h1 className="templates-title">{t.templatesTitle}</h1>
        <p className="templates-subtitle">{t.templatesSubtitle}</p>
      </div>

      <div className="templates-grid">
        {templatesList.map((tpl) => {
          const isSelected = selectedTemplate === tpl.id;
          
          return (
            <div key={tpl.id} className={`template-card card ${isSelected ? 'selected' : ''}`}>
              {/* Previsualización del layout en miniatura (Wireframe) */}
              <div className={`template-wireframe ${tpl.visualClass}`}>
                {/* Estructura básica simulada del CV */}
                <div className="wf-header">
                  <div className="wf-avatar"></div>
                  <div className="wf-title-group">
                    <div className="wf-line wf-name"></div>
                    <div className="wf-line wf-subtitle"></div>
                  </div>
                </div>
                <div className="wf-body">
                  <div className="wf-sidebar">
                    <div className="wf-line wf-sb-heading"></div>
                    <div className="wf-line wf-sb-item"></div>
                    <div className="wf-line wf-sb-item"></div>
                  </div>
                  <div className="wf-main">
                    <div className="wf-line wf-sec-heading"></div>
                    <div className="wf-line wf-body-text"></div>
                    <div className="wf-line wf-body-text"></div>
                    <div className="wf-line wf-sec-heading"></div>
                    <div className="wf-line wf-body-text"></div>
                  </div>
                </div>
              </div>

              <div className="template-info">
                <div className="flex-between align-center" style={{ marginBottom: '8px' }}>
                  <h3 className="template-name">{tpl.name}</h3>
                  <span className={`badge ${tpl.atsScore >= 90 ? 'badge-success' : tpl.atsScore >= 80 ? 'badge-primary' : 'badge-danger'}`}>
                    ATS: {tpl.atsScore}%
                  </span>
                </div>
                
                <p className="template-desc">{tpl.desc}</p>
                
                <button
                  className={`btn w-full btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedTemplate(tpl.id)}
                >
                  {isSelected ? (
                    <>
                      <Check size={14} />
                      {t.templateSelected}
                    </>
                  ) : (
                    t.btnSelectTemplate
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
