import React, { useState, useRef, useEffect } from 'react';
import { User, Briefcase, GraduationCap, Code, Sliders, ChevronLeft, ChevronRight, Plus, Trash2, Camera, Crop, Check, AlertTriangle } from 'lucide-react';

export default function CoreBuilder({ userData, setUserData, t, activeStep, setActiveStep }) {
  // Local state for skills input (comma separated)
  const [hardSkillsInput, setHardSkillsInput] = useState(userData.skills.hard?.join(', ') || '');
  const [softSkillsInput, setSoftSkillsInput] = useState(userData.skills.soft?.join(', ') || '');

  // Photo Crop Modal State
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [originalImageSrc, setOriginalImageSrc] = useState(null);
  const [cropType, setCropType] = useState('circle'); // circle, square
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const fileInputRef = useRef(null);
  const canvasRef = useRef(null);
  const cropContainerRef = useRef(null);

  // Synced local state with global userData skills
  useEffect(() => {
    setHardSkillsInput(userData.skills.hard?.join(', ') || '');
    setSoftSkillsInput(userData.skills.soft?.join(', ') || '');
  }, [userData.skills]);

  // Steps definitions
  const steps = [
    { id: 0, label: t.step1, icon: User },
    { id: 1, label: t.step2, icon: User },
    { id: 2, label: t.step3, icon: Briefcase },
    { id: 3, label: t.step4, icon: GraduationCap },
    { id: 4, label: t.step5, icon: Code },
    { id: 5, label: t.step6, icon: Sliders }
  ];

  // Helper to check for numbers in bullets (ATS metric verification)
  const checkBulletMetrics = (bullet) => {
    if (!bullet || bullet.trim() === '') return true;
    // Regex matches any number (digit) in the bullet
    return /\d+/.test(bullet);
  };

  // State handlers
  const handlePersonalDataChange = (field, value) => {
    setUserData((prev) => ({
      ...prev,
      personalData: {
        ...prev.personalData,
        [field]: value
      }
    }));
  };

  const handleCustomizationChange = (field, value) => {
    setUserData((prev) => ({
      ...prev,
      customization: {
        ...prev.customization,
        [field]: value
      }
    }));
  };

  // Work Experience Handlers
  const handleAddExperience = () => {
    setUserData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now().toString(),
          company: '',
          role: '',
          dates: '',
          description: ''
        }
      ]
    }));
  };

  const handleRemoveExperience = (id) => {
    setUserData((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id)
    }));
  };

  const handleExperienceChange = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  // Education Handlers
  const handleAddEducation = () => {
    setUserData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now().toString(),
          institution: '',
          degree: '',
          dates: ''
        }
      ]
    }));
  };

  const handleRemoveEducation = (id) => {
    setUserData((prev) => ({
      ...prev,
      education: prev.education.filter((item) => item.id !== id)
    }));
  };

  const handleEducationChange = (id, field, value) => {
    setUserData((prev) => ({
      ...prev,
      education: prev.education.map((item) => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  // Skills input handlers
  const handleSkillsBlur = () => {
    const hardArray = hardSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');
    const softArray = softSkillsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');
    
    setUserData((prev) => ({
      ...prev,
      skills: {
        hard: hardArray,
        soft: softArray
      }
    }));
  };

  // Profile photo cropping logic
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImageSrc(event.target.result);
        setZoom(1);
        setOffset({ x: 0, y: 0 });
        setIsCropModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag handlers for cropping view
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for crop drag
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - offset.x, y: e.touches[0].clientY - offset.y });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    setOffset({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y
    });
  };

  // Perform Cropping on Canvas
  const applyCrop = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = originalImageSrc;
    
    img.onload = () => {
      // Set output canvas size (e.g. 300x300 for clean render)
      canvas.width = 300;
      canvas.height = 300;
      
      ctx.clearRect(0, 0, 300, 300);
      
      // Calculate layout coordinates
      const cropSize = 200; // Target diameter in widget
      const centerX = 150; // Canvas center
      const centerY = 150;
      
      if (cropType === 'circle') {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 150, 0, 2 * Math.PI);
        ctx.clip();
      }
      
      // Scale image calculations
      const scale = zoom * (300 / img.width);
      const w = img.width * scale;
      const h = img.height * scale;
      const x = centerX - w / 2 + offset.x * (300 / cropSize);
      const y = centerY - h / 2 + offset.y * (300 / cropSize);
      
      ctx.drawImage(img, x, y, w, h);
      
      // Export base64
      const croppedBase64 = canvas.toDataURL('image/jpeg', 0.9);
      handlePersonalDataChange('avatar', croppedBase64);
      setIsCropModalOpen(false);
    };
  };

  const colorPalettes = [
    { name: 'Indigo Corporate', primary: '#4f46e5', secondary: '#475569', accent: '#6366f1' },
    { name: 'Classic Navy', primary: '#1e3a8a', secondary: '#334155', accent: '#3b82f6' },
    { name: 'Forest Emerald', primary: '#0f766e', secondary: '#374151', accent: '#10b981' },
    { name: 'Deep Plum', primary: '#6b21a8', secondary: '#4b5563', accent: '#a855f7' },
    { name: 'High Charcoal', primary: '#1f2937', secondary: '#4b5563', accent: '#6b7280' },
    { name: 'Warm Crimson', primary: '#991b1b', secondary: '#57534e', accent: '#ef4444' }
  ];

  const fontsList = [
    { id: 'Inter', name: 'Inter (Moderno Sans)' },
    { id: 'Roboto', name: 'Roboto (Limpio Sans)' },
    { id: 'Lora', name: 'Lora (Elegante Serif)' },
    { id: 'Arial', name: 'Arial (ATS Tradicional)' },
    { id: 'Georgia', name: 'Georgia (Clásico Serif)' },
    { id: 'Outfit', name: 'Outfit (Geométrico)' }
  ];

  return (
    <div className="core-builder-view card">
      {/* Wizard Step Navigation */}
      <div className="wizard-navigation">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = activeStep === step.id;
          const isCompleted = activeStep > step.id;
          
          return (
            <button
              key={step.id}
              className={`wizard-step-tab ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => setActiveStep(step.id)}
            >
              <div className="step-badge">
                {isCompleted ? <Check size={14} /> : <Icon size={16} />}
              </div>
              <span className="step-label">{step.label}</span>
            </button>
          );
        })}
      </div>

      <div className="wizard-form-body">
        {/* PASO 1: CONTACTO */}
        {activeStep === 0 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">{t.step1}</h2>
            
            {/* Módulo de foto */}
            <div className="photo-upload-section">
              <div className="photo-preview-container">
                {userData.personalData.avatar ? (
                  <img src={userData.personalData.avatar} alt="Avatar" className="photo-preview-image" />
                ) : (
                  <div className="photo-placeholder-decor">
                    <Camera size={28} />
                  </div>
                )}
                <button className="photo-upload-overlay" onClick={() => fileInputRef.current.click()}>
                  <Camera size={18} />
                  <span>Subir</span>
                </button>
              </div>
              
              <div className="photo-upload-meta">
                <label className="form-label">{t.photoLabel}</label>
                <p className="setting-desc">{t.photoHint}</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*"
                  onChange={handlePhotoUpload}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t.nameLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.personalData.name}
                  onChange={(e) => handlePersonalDataChange('name', e.target.value)}
                  placeholder="ej. Carlos Mendoza"
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.jobTitleLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.personalData.title}
                  onChange={(e) => handlePersonalDataChange('title', e.target.value)}
                  placeholder="ej. Ingeniero de Software Frontend"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t.phoneLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.personalData.phone}
                  onChange={(e) => handlePersonalDataChange('phone', e.target.value)}
                  placeholder="ej. +34 612 345 678"
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.emailLabel}</label>
                <input
                  type="email"
                  className="form-control"
                  value={userData.personalData.email}
                  onChange={(e) => handlePersonalDataChange('email', e.target.value)}
                  placeholder="ej. carlos@email.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t.linkedinLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.personalData.linkedin}
                  onChange={(e) => handlePersonalDataChange('linkedin', e.target.value)}
                  placeholder="ej. linkedin.com/in/carlos"
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.websiteLabel}</label>
                <input
                  type="text"
                  className="form-control"
                  value={userData.personalData.website}
                  onChange={(e) => handlePersonalDataChange('website', e.target.value)}
                  placeholder="ej. carlosmendoza.dev"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: PERFIL */}
        {activeStep === 1 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">{t.summaryTitle}</h2>
            <p className="setting-desc" style={{ marginBottom: '16px' }}>{t.summaryDesc}</p>
            
            <div className="form-group">
              <textarea
                className="form-control"
                style={{ minHeight: '180px', lineHeight: '1.5' }}
                value={userData.personalData.summary}
                onChange={(e) => handlePersonalDataChange('summary', e.target.value)}
                placeholder={t.summaryPlaceholder}
              />
              <div className="flex-between" style={{ marginTop: '8px', fontSize: '0.8rem' }}>
                <span className={userData.personalData.summary?.trim().length > 100 ? 'text-emerald-500' : 'text-slate-500'}>
                  Largo: {userData.personalData.summary?.length || 0} caracteres
                </span>
                <span className="text-slate-500">Recomendado: 200 - 450 caracteres</span>
              </div>
            </div>
          </div>
        )}

        {/* PASO 3: EXPERIENCIA */}
        {activeStep === 2 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">{t.expTitle}</h2>
            <p className="setting-desc" style={{ marginBottom: '16px' }}>{t.expDesc}</p>

            <div className="items-list-container">
              {userData.experience.map((exp, idx) => {
                const descBullets = exp.description.split('\n').filter(b => b.trim() !== '');
                const hasMetricWarning = descBullets.length > 0 && descBullets.some(b => !checkBulletMetrics(b));
                
                return (
                  <div key={exp.id} className="subform-card card">
                    <div className="flex-between align-center" style={{ marginBottom: '16px' }}>
                      <h4 style={{ color: 'var(--app-primary)', fontWeight: 'bold' }}>Exp. #{idx + 1}</h4>
                      <button className="btn btn-danger btn-sm" onClick={() => handleRemoveExperience(exp.id)}>
                        <Trash2 size={14} /> Eliminar
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">{t.companyLabel}</label>
                        <input
                          type="text"
                          className="form-control"
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                          placeholder="ej. TechSolutions"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">{t.roleLabel}</label>
                        <input
                          type="text"
                          className="form-control"
                          value={exp.role}
                          onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)}
                          placeholder="ej. Desarrollador React"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">{t.datesLabel}</label>
                      <input
                        type="text"
                        className="form-control"
                        value={exp.dates}
                        onChange={(e) => handleExperienceChange(exp.id, 'dates', e.target.value)}
                        placeholder="ej. 2021 - Presente"
                      />
                    </div>

                    <div className="form-group">
                      <div className="flex-between">
                        <label className="form-label">{t.achievementsLabel}</label>
                        {hasMetricWarning && (
                          <span className="badge badge-danger" style={{ gap: '2px' }}>
                            <AlertTriangle size={10} /> Faltan Métricas
                          </span>
                        )}
                      </div>
                      <p className="setting-desc" style={{ marginBottom: '8px' }}>{t.achievementsDesc}</p>
                      <textarea
                        className="form-control"
                        style={{ minHeight: '120px', fontSize: '0.9rem', lineHeight: '1.4' }}
                        value={exp.description}
                        onChange={(e) => handleExperienceChange(exp.id, 'description', e.target.value)}
                        placeholder={t.achievementsPlaceholder}
                      />
                      {hasMetricWarning && (
                        <div className="alert-inline-warning">
                          <AlertTriangle size={14} />
                          <span>¡Consejo ATS!: Tus viñetas carecen de datos numéricos. Los reclutadores y algoritmos prefieren ver logros del estilo: "Optimicé un 20% el tiempo de renderizado" en lugar de "Optimicé código".</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              <button className="btn btn-secondary w-full" onClick={handleAddExperience}>
                <Plus size={16} /> {t.addExpBtn}
              </button>
            </div>
          </div>
        )}

        {/* PASO 4: EDUCACIÓN */}
        {activeStep === 3 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">{t.eduTitle}</h2>
            <p className="setting-desc" style={{ marginBottom: '16px' }}>{t.eduDesc}</p>

            <div className="items-list-container">
              {userData.education.map((edu, idx) => (
                <div key={edu.id} className="subform-card card">
                  <div className="flex-between align-center" style={{ marginBottom: '16px' }}>
                    <h4 style={{ color: 'var(--app-primary)', fontWeight: 'bold' }}>Edu. #{idx + 1}</h4>
                    <button className="btn btn-danger btn-sm" onClick={() => handleRemoveEducation(edu.id)}>
                      <Trash2 size={14} /> Eliminar
                    </button>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">{t.degreeLabel}</label>
                      <input
                        type="text"
                        className="form-control"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(edu.id, 'degree', e.target.value)}
                        placeholder="ej. Ingeniería de Software"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{t.institutionLabel}</label>
                      <input
                        type="text"
                        className="form-control"
                        value={edu.institution}
                        onChange={(e) => handleEducationChange(edu.id, 'institution', e.target.value)}
                        placeholder="ej. Universidad de Buenos Aires"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t.datesLabel}</label>
                    <input
                      type="text"
                      className="form-control"
                      value={edu.dates}
                      onChange={(e) => handleEducationChange(edu.id, 'dates', e.target.value)}
                      placeholder="ej. 2016 - 2020"
                    />
                  </div>
                </div>
              ))}

              <button className="btn btn-secondary w-full" onClick={handleAddEducation}>
                <Plus size={16} /> {t.addEduBtn}
              </button>
            </div>
          </div>
        )}

        {/* PASO 5: HABILIDADES */}
        {activeStep === 4 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">{t.skillsTitle}</h2>
            <p className="setting-desc" style={{ marginBottom: '16px' }}>{t.skillsDesc}</p>

            <div className="form-group">
              <label className="form-label">{t.hardSkillsLabel}</label>
              <textarea
                className="form-control"
                style={{ minHeight: '100px' }}
                value={hardSkillsInput}
                onChange={(e) => setHardSkillsInput(e.target.value)}
                onBlur={handleSkillsBlur}
                placeholder={t.skillsPlaceholder}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t.softSkillsLabel}</label>
              <textarea
                className="form-control"
                style={{ minHeight: '100px' }}
                value={softSkillsInput}
                onChange={(e) => setSoftSkillsInput(e.target.value)}
                onBlur={handleSkillsBlur}
                placeholder="ej. Liderazgo, Comunicación, Trabajo en equipo"
              />
            </div>
          </div>
        )}

        {/* PASO 6: ESTILOS / PERSONALIZACIÓN */}
        {activeStep === 5 && (
          <div className="wizard-step-content animation-slide-in">
            <h2 className="step-section-title">Ajustes Visuales del CV</h2>
            <p className="setting-desc" style={{ marginBottom: '24px' }}>Modifica la estructura visual y de tipografías del currículum actual en tiempo real.</p>

            {/* Selector de Fuentes */}
            <div className="style-section-row card" style={{ marginBottom: '20px' }}>
              <label className="form-label">{t.customFont}</label>
              <div className="fonts-grid">
                {fontsList.map((f) => (
                  <button
                    key={f.id}
                    className={`font-select-btn ${userData.customization.fontFamily === f.id ? 'active' : ''}`}
                    onClick={() => handleCustomizationChange('fontFamily', f.id)}
                    style={{ fontFamily: f.id }}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector de Margen */}
            <div className="style-section-row card" style={{ marginBottom: '20px' }}>
              <label className="form-label">{t.customMargins}</label>
              <div className="margins-buttons">
                <button
                  className={`toggle-btn ${userData.customization.margin === 15 ? 'active' : ''}`}
                  onClick={() => handleCustomizationChange('margin', 15)}
                >
                  {t.marginCompact} (15px)
                </button>
                <button
                  className={`toggle-btn ${userData.customization.margin === 25 ? 'active' : ''}`}
                  onClick={() => handleCustomizationChange('margin', 25)}
                >
                  {t.marginBalanced} (25px)
                </button>
                <button
                  className={`toggle-btn ${userData.customization.margin === 40 ? 'active' : ''}`}
                  onClick={() => handleCustomizationChange('margin', 40)}
                >
                  {t.marginSpacious} (40px)
                </button>
              </div>
            </div>

            {/* Paletas de colores */}
            <div className="style-section-row card" style={{ marginBottom: '20px' }}>
              <label className="form-label">{t.customColors}</label>
              <div className="palettes-grid">
                {colorPalettes.map((p, idx) => (
                  <button
                    key={idx}
                    className={`palette-select-btn ${userData.customization.themeColor === p.primary ? 'active' : ''}`}
                    onClick={() => handleCustomizationChange('themeColor', p.primary)}
                  >
                    <div className="palette-color-preview" style={{ backgroundColor: p.primary }}></div>
                    <span className="palette-color-name">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tamaños de letra */}
            <div className="style-section-row card">
              <label className="form-label">{t.customFontSizes}</label>
              
              <div className="slider-control-group" style={{ marginBottom: '16px' }}>
                <div className="flex-between">
                  <span className="slider-label">{t.sizeTitleLabel}</span>
                  <span className="slider-value">{userData.customization.fontSizeTitle}px</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="36"
                  value={userData.customization.fontSizeTitle}
                  className="style-slider"
                  onChange={(e) => handleCustomizationChange('fontSizeTitle', parseInt(e.target.value))}
                />
              </div>

              <div className="slider-control-group" style={{ marginBottom: '16px' }}>
                <div className="flex-between">
                  <span className="slider-label">{t.sizeSectionLabel}</span>
                  <span className="slider-value">{userData.customization.fontSizeSection}px</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="24"
                  value={userData.customization.fontSizeSection}
                  className="style-slider"
                  onChange={(e) => handleCustomizationChange('fontSizeSection', parseInt(e.target.value))}
                />
              </div>

              <div className="slider-control-group">
                <div className="flex-between">
                  <span className="slider-label">{t.sizeBodyLabel}</span>
                  <span className="slider-value">{userData.customization.fontSizeBody}px</span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="16"
                  value={userData.customization.fontSizeBody}
                  className="style-slider"
                  onChange={(e) => handleCustomizationChange('fontSizeBody', parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer del Asistente */}
      <div className="wizard-actions-footer">
        <button
          className="btn btn-secondary"
          onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
          disabled={activeStep === 0}
        >
          <ChevronLeft size={16} />
          {t.prevBtn}
        </button>
        
        <button
          className="btn btn-primary"
          onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
          disabled={activeStep === steps.length - 1}
        >
          {t.nextBtn}
          <ChevronRight size={16} />
        </button>
      </div>

      {/* MODAL DE RECORTE DE IMAGEN */}
      {isCropModalOpen && (
        <div className="modal-overlay" onClick={() => setIsCropModalOpen(false)}>
          <div className="modal-content crop-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{t.cropTitle}</h2>
              <button className="icon-btn" onClick={() => setIsCropModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body text-center">
              {/* Contenedor del recorte */}
              <div 
                ref={cropContainerRef}
                className="crop-area-container"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleMouseUp}
              >
                <div 
                  className="crop-image-wrapper"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                    cursor: isDragging ? 'grabbing' : 'grab'
                  }}
                >
                  <img 
                    src={originalImageSrc} 
                    alt="Original Upload" 
                    draggable={false}
                    className="crop-source-image"
                  />
                </div>

                {/* Zona de recorte superpuesta */}
                <div className={`crop-frame-mask ${cropType}`}></div>
              </div>

              {/* Controles de zoom y tipo */}
              <div className="crop-controls-panel" style={{ marginTop: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Zoom</label>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="3" 
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="style-slider"
                  />
                </div>

                <div className="theme-toggle-buttons" style={{ justifyContent: 'center' }}>
                  <button 
                    className={`toggle-btn ${cropType === 'circle' ? 'active' : ''}`}
                    onClick={() => setCropType('circle')}
                  >
                    <Crop size={14} />
                    {t.cropCircle}
                  </button>
                  <button 
                    className={`toggle-btn ${cropType === 'square' ? 'active' : ''}`}
                    onClick={() => setCropType('square')}
                  >
                    <Crop size={14} />
                    {t.cropSquare}
                  </button>
                </div>
              </div>

              {/* Canvas oculto para exportar recorte */}
              <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsCropModalOpen(false)}>
                {t.closeBtn}
              </button>
              <button className="btn btn-primary" onClick={applyCrop}>
                {t.cropApply}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Inline Close Icon helper for Crop Modal
function X({ size }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}
