import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { LoginScreen } from './components/LoginScreen';
import { Header } from './components/Header';
import { ToolsGrid } from './components/ToolsGrid';
import { AdminPanel } from './components/AdminPanel';
import { RodaVidaTool } from './components/tools/RodaVidaTool';
import { ForcasFraquezasTool } from './components/tools/ForcasFraquezasTool';
import { InteligenciaEmocionalTool } from './components/tools/InteligenciaEmocionalTool';
import { ComingSoonTool } from './components/tools/ComingSoonTool';
import { PersonalidadeTool } from './components/tools/PersonalidadeTool';
import { ValoresTool } from './components/tools/ValoresTool';
import { AprendizagemTool } from './components/tools/AprendizagemTool';
import { PropositorTool } from './components/tools/PropositorTool';
import { GestaoTempoTool } from './components/tools/GestaoTempoTool';
import { TOOLS } from './constants/tools';
import './App.css';

function App() {
  const { user, isLoading } = useAuth();
  const [currentTool, setCurrentTool] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-500">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-2xl mb-6 animate-pulse">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9333ea" strokeWidth="2">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white">Insight+</h1>
          <p className="text-blue-100 mt-2">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  const handleSelectTool = (toolId) => {
    setCurrentTool(toolId);
  };

  const handleBackHome = () => {
    setCurrentTool(null);
  };

  const renderToolComponent = () => {
    switch (currentTool) {
      case 'roda-vida':
        return <RodaVidaTool onBack={handleBackHome} />;
      case 'personalidade':
        return <PersonalidadeTool onBack={handleBackHome} />;
      case 'forcas-fraquezas':
        return <ForcasFraquezasTool onBack={handleBackHome} />;
      case 'inteligencia-emocional':
        return <InteligenciaEmocionalTool onBack={handleBackHome} />;
      case 'valores':
        return <ValoresTool onBack={handleBackHome} />;
      case 'aprendizagem':
        return <AprendizagemTool onBack={handleBackHome} />;
      case 'proposito':
        return <PropositorTool onBack={handleBackHome} />;
      case 'gestao-tempo':
        return <GestaoTempoTool onBack={handleBackHome} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <Header onShowAdmin={() => setShowAdmin(true)} onBackHome={handleBackHome} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!currentTool ? (
          <>
            <div className="text-center max-w-3xl mx-auto mb-8">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
                Bem-vindo, {user.name.split(' ')[0]}!
              </h2>
              <p className="text-lg text-slate-600">
                Explore 8 ferramentas poderosas de autoconhecimento. Cada avaliação gera um relatório completo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                  8
                </div>
                <div className="text-slate-600 text-sm mt-1">Ferramentas Disponíveis</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-blue-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                  0
                </div>
                <div className="text-slate-600 text-sm mt-1">Cadastros Realizados</div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-indigo-100">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                  100%
                </div>
                <div className="text-slate-600 text-sm mt-1">Gratuito</div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Escolha sua ferramenta</h3>
              <ToolsGrid onSelectTool={handleSelectTool} />
            </div>
          </>
        ) : (
          <div className="max-w-4xl mx-auto">
            {renderToolComponent()}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-purple-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-slate-600 text-sm">
            © 2025 Insight+ • Desenvolvido com 💜 por Roner Anderson
          </p>
        </div>
      </footer>

      <AdminPanel isOpen={showAdmin} onClose={() => setShowAdmin(false)} />
    </div>
  );
}

export default App;
