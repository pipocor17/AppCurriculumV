import React, { useState, useEffect } from 'react';
import { Settings, Sparkles } from 'lucide-react';
import BottomNav from './components/BottomNav';
import SettingsModal from './components/SettingsModal';
import Dashboard from './components/Dashboard';
import Templates from './components/Templates';
import CoreBuilder from './components/CoreBuilder';
import Download from './components/Download';
import { translations } from './utils/translations';

// Default resume data to serve as mock/placeholder
const defaultUserData = {
  personalData: {
    name: 'Carlos Mendoza',
    phone: '+34 612 345 678',
    email: 'carlos.mendoza@email.com',
    linkedin: 'linkedin.com/in/carlos-mendoza',
    website: 'carlosmendoza.dev',
    title: 'Ingeniero de Software Frontend Senior',
    summary: 'Desarrollador Frontend con más de 6 años de experiencia especializado en React, TypeScript y optimización de rendimiento web. Enfocado en crear interfaces de usuario accesibles, rápidas y atractivas que impulsan la conversión y mejoran la retención de usuarios.',
    avatar: '' // Base64 avatar data
  },
  experience: [
    {
      id: '1',
      company: 'TechSolutions Global',
      role: 'Frontend Tech Lead',
      dates: 'Octubre 2022 - Presente',
      description: '- Lideré un equipo de 5 desarrolladores en la migración de una plataforma legacy a Next.js, logrando mejorar el tiempo de carga (LCP) en un 42% y aumentando la retención en un 15%.\n- Implementé un sistema de diseño propio basado en web components que redujo el tiempo de desarrollo de nuevas funcionalidades en un 30%.\n- Establecí estándares de accesibilidad (WCAG AA) reduciendo los reportes de usabilidad a cero.'
    },
    {
      id: '2',
      company: 'Innova Software',
      role: 'Desarrollador Frontend Senior',
      dates: 'Marzo 2020 - Septiembre 2022',
      description: '- Diseñé e implementé la arquitectura de estado global para una aplicación SaaS utilizando Redux Toolkit, optimizando el renderizado y reduciendo el consumo de memoria en un 25%.\n- Colaboré con el equipo de UX/UI para diseñar micro-animaciones interactivas que incrementaron el CTR de registros en un 18%.\n- Mentoricé a 4 desarrolladores junior ayudándolos a acelerar su incorporación al equipo en un 50%.'
    }
  ],
  education: [
    {
      id: '1',
      institution: 'Universidad Politécnica de Madrid',
      degree: 'Grado en Ingeniería Informática',
      dates: '2015 - 2019'
    }
  ],
  skills: {
    hard: ['React', 'TypeScript', 'Next.js', 'CSS Grid/Flexbox', 'Git', 'Webpack', 'Testing Library', 'REST APIs', 'GraphQL', 'Performance Optimization', 'WCAG Accessibility'],
    soft: ['Liderazgo de Equipos', 'Comunicación Asertiva', 'Mentoría', 'Pensamiento Crítico', 'Resolución de Problemas', 'Trabajo Colaborativo']
  },
  customization: {
    themeColor: '#4f46e5',
    fontFamily: 'Inter',
    fontSizeTitle: 28,
    fontSizeSection: 18,
    fontSizeBody: 11,
    margin: 25
  }
};

const defaultSettings = {
  language: 'es',
  theme: 'light',
  masterProfile: null
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState('minimalist');
  const [editorStep, setEditorStep] = useState(0); // active step in CoreBuilder wizard

  // Hydrate user data from LocalStorage or fallback
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('cv_builder_user_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading user data from local storage", e);
      }
    }
    return defaultUserData;
  });

  // Hydrate settings from LocalStorage or fallback
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('cv_builder_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading settings from local storage", e);
      }
    }
    return defaultSettings;
  });

  // Sync state back to LocalStorage
  useEffect(() => {
    localStorage.setItem('cv_builder_user_data', JSON.stringify(userData));
  }, [userData]);

  useEffect(() => {
    localStorage.setItem('cv_builder_settings', JSON.stringify(settings));
    
    // Apply UI theme class
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  // Translate helpers
  const t = translations[settings.language] || translations.es;

  const updateSettings = (newSettings) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      
      // If master profile is updated, sync text to active CV if it matches
      if (newSettings.masterProfile) {
        setUserData((prevUser) => ({
          ...prevUser,
          personalData: {
            ...prevUser.personalData,
            name: newSettings.masterProfile.name || prevUser.personalData.name,
            email: newSettings.masterProfile.email || prevUser.personalData.email,
            phone: newSettings.masterProfile.phone || prevUser.personalData.phone,
            linkedin: newSettings.masterProfile.linkedin || prevUser.personalData.linkedin
          }
        }));
      }
      return updated;
    });
  };

  return (
    <div className="app-container">
      {/* Barra de título y cabecera */}
      <header className="app-header">
        <div className="logo-section">
          <div className="logo-icon">📝</div>
          <div className="logo-text">CV<span>Builder</span> Pro</div>
        </div>
        <div className="header-actions">
          <button className="icon-btn" onClick={() => setIsSettingsOpen(true)} aria-label={t.settingsTitle}>
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Cuerpo principal */}
      <main className="app-content">
        {activeTab === 'home' && (
          <Dashboard 
            userData={userData} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            t={t} 
            setEditorStep={setEditorStep}
          />
        )}
        {activeTab === 'templates' && (
          <Templates 
            selectedTemplate={selectedTemplate} 
            setSelectedTemplate={setSelectedTemplate} 
            t={t} 
          />
        )}
        {activeTab === 'editor' && (
          <CoreBuilder 
            userData={userData} 
            setUserData={setUserData} 
            t={t} 
            activeStep={editorStep}
            setActiveStep={setEditorStep}
          />
        )}
        {activeTab === 'download' && (
          <Download 
            userData={userData} 
            selectedTemplate={selectedTemplate} 
            t={t} 
          />
        )}
      </main>

      {/* Menú inferior */}
      <BottomNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        t={t} 
      />

      {/* Modal de Configuración */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings} 
        updateSettings={updateSettings} 
        t={t} 
      />
    </div>
  );
}
