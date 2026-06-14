import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { Download as DownloadIcon, Image as ImageIcon, Share2, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import CVRenderer from './CVRenderer';

export default function Download({ userData, selectedTemplate, t }) {
  const [isCapturingPng, setIsCapturingPng] = useState(false);

  // Check if current setup has potential ATS filtering issues
  const isAtsRisk = ['creative', 'modern', 'hybrid', 'europass', 'functional'].includes(selectedTemplate) || userData.personalData.avatar;
  const isPerfectAts = ['minimalist', 'highimpact'].includes(selectedTemplate) && !userData.personalData.avatar;

  // PDF Export Engine (using browser native high-fidelity print to PDF inside hidden iframe)
  const handleDownloadPdf = () => {
    let iframe = document.getElementById('cv-print-iframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'cv-print-iframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      iframe.style.zIndex = '-100';
      document.body.appendChild(iframe);
    }

    const doc = iframe.contentDocument || iframe.contentWindow.document;
    
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${userData.personalData.name || 'CV'}</title>
        <meta charset="UTF-8" />
        <!-- Include Google Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
        
        <!-- Copy active page styles dynamically -->
        ${Array.from(document.querySelectorAll('link[rel="stylesheet"], style')).map(el => el.outerHTML).join('\n')}
        
        <style>
          body {
            margin: 0;
            padding: 0;
            background-color: white !important;
            color: black !important;
            width: 100% !important;
            height: auto !important;
          }
          .cv-document-container {
            box-shadow: none !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: var(--cv-margin) !important;
            border-radius: 0 !important;
            min-height: auto !important;
          }
          /* Print configuration directives */
          @page {
            size: A4 portrait;
            margin: 0;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        </style>
      </head>
      <body>
        <div id="cv-print-content"></div>
      </body>
      </html>
    `);
    doc.close();

    const printContent = doc.getElementById('cv-print-content');
    const previewElement = document.getElementById('cv-rendered-preview-container');
    
    if (previewElement) {
      printContent.innerHTML = previewElement.innerHTML;
      
      // Inline styles synchronization
      const sourceContainer = previewElement.querySelector('.cv-document-container');
      const destContainer = printContent.querySelector('.cv-document-container');
      if (sourceContainer && destContainer) {
        destContainer.style.cssText = sourceContainer.style.cssText;
      }
      
      // Wait for stylesheets and font families to resolve
      setTimeout(() => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      }, 500);
    }
  };

  // High Resolution PNG Renderer
  const handleDownloadPng = () => {
    const previewElement = document.querySelector('#cv-rendered-preview-container .cv-document-container');
    if (!previewElement) return;

    setIsCapturingPng(true);

    const options = {
      scale: 2.5, // Crisp 2.5x retina-scaling
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    };

    html2canvas(previewElement, options)
      .then((canvas) => {
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        const userCleanName = (userData.personalData.name || 'curriculum').toLowerCase().replace(/\s+/g, '_');
        link.download = `cv_${userCleanName}.png`;
        link.href = image;
        link.click();
        setIsCapturingPng(false);
      })
      .catch((err) => {
        console.error("Error capturing PNG: ", err);
        setIsCapturingPng(false);
      });
  };

  // Share using Web Share API with local fallback
  const handleShare = async () => {
    const shareData = {
      title: `CV - ${userData.personalData.name || 'Profesional'}`,
      text: `Creador de currículums profesionales ATS. Mira mi perfil como ${userData.personalData.title || 'Especialista'}.`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        copyShareLink();
      }
    } else {
      copyShareLink();
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => alert(t.shareSuccess || "¡Enlace copiado con éxito!"))
      .catch(() => alert("No se pudo copiar el enlace"));
  };

  return (
    <div className="download-view">
      <div className="download-header text-center" style={{ marginBottom: '24px' }}>
        <h1 className="templates-title">{t.downloadTitle}</h1>
        <p className="templates-subtitle">{t.downloadSubtitle}</p>
      </div>

      <div className="download-layout">
        {/* Lado Izquierdo: Previsualización interactiva */}
        <div className="preview-column">
          <div className="cv-interactive-wrapper" id="cv-rendered-preview-container">
            <CVRenderer userData={userData} selectedTemplate={selectedTemplate} />
          </div>
        </div>

        {/* Lado Derecho: Controles y consejos ATS */}
        <div className="controls-column">
          <div className="card action-buttons-card">
            <h3>Exportar Currículum</h3>
            <p className="setting-desc" style={{ marginBottom: '16px' }}>Genera tu documento en formatos listos para postulaciones.</p>

            <div className="action-buttons-stack">
              <button className="btn btn-primary" onClick={handleDownloadPdf} style={{ width: '100%' }}>
                <DownloadIcon size={18} />
                {t.btnDownloadPdf}
              </button>

              <button 
                className="btn btn-secondary" 
                onClick={handleDownloadPng} 
                style={{ width: '100%' }}
                disabled={isCapturingPng}
              >
                <ImageIcon size={18} />
                {isCapturingPng ? 'Renderizando...' : t.btnDownloadPng}
              </button>

              <button className="btn btn-secondary animate-hover" onClick={handleShare} style={{ width: '100%' }}>
                <Share2 size={18} />
                {t.btnShare}
              </button>
            </div>
          </div>

          {/* Tarjeta de advertencias y consejos ATS */}
          {isAtsRisk && (
            <div className="card ats-feedback-card ats-warning">
              <div className="card-alert-header">
                <AlertTriangle size={20} className="text-warning-icon" />
                <h4>{t.atsAlertTitle}</h4>
              </div>
              <p>{t.atsAlertText}</p>
              <div className="info-badge-box">
                <Info size={14} />
                <span>¿Sabías qué? El 75% de las grandes corporaciones usan robots ATS para filtrar currículums antes de que lleguen a ojos humanos.</span>
              </div>
            </div>
          )}

          {isPerfectAts && (
            <div className="card ats-feedback-card ats-success">
              <div className="card-alert-header">
                <CheckCircle size={20} className="text-success-icon" />
                <h4>{t.atsCleanTitle}</h4>
              </div>
              <p>{t.atsCleanText}</p>
              <div className="info-badge-box">
                <Info size={14} />
                <span>Esta plantilla estructurada en una sola columna asegura una legibilidad de caracteres del 100% para todo tipo de software ATS.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
